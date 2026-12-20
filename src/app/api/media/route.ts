import { NextRequest, NextResponse } from "next/server"

/**
 * Same-origin proxy for media bytes used by the waveform renderer.
 * Browsers can play the original URL directly, but waveform peak generation
 * needs to fetch and decode audio samples — that fetch is otherwise blocked
 * by cross-origin rules when the API lives on another port/domain.
 * Range requests are supported so only a bounded prefix is downloaded.
 */
export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("url")
  if (!raw) {
    return new NextResponse("Missing url", { status: 400 })
  }

  let target: URL
  try {
    target = new URL(raw)
    if (!["http:", "https:"].includes(target.protocol) || target.username || target.password) {
      throw new Error("Invalid protocol")
    }
  } catch {
    return new NextResponse("Invalid url", { status: 400 })
  }

  const allowed = new Set<string>()
  allowed.add("c223346.parspack.net")
  const apiBase = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1
  if (apiBase) {
    try {
      allowed.add(new URL(apiBase).host)
    } catch {
      // ignore malformed env value
    }
  }
  allowed.add("localhost:8000")
  allowed.add("127.0.0.1:8000")
  if (process.env.MEDIA_PROXY_ALLOWED_HOST) {
    allowed.add(process.env.MEDIA_PROXY_ALLOWED_HOST)
  }
  // Media served from object storage (e.g. ParsPack S3) lives on another
  // host; allow it when the endpoint is known from server env.
  for (const value of [process.env.AWS_S3_ENDPOINT_URL, process.env.MEDIA_URL]) {
    if (!value) continue
    try {
      allowed.add(new URL(value).host)
    } catch {
      // ignore malformed env value
    }
  }

  if (!allowed.has(target.host)) {
    return new NextResponse("Host not allowed", { status: 403 })
  }

  try {
    const range = request.headers.get("range")
    const upstream = await fetch(target.toString(), {
      cache: "no-store",
      redirect: "error",
      headers: range ? { Range: range } : undefined,
    })
    if (!upstream.ok && upstream.status !== 206) {
      return new NextResponse("Media unavailable", {
        status: upstream.status === 404 ? 404 : 502,
      })
    }

    const headers = new Headers({
      "Content-Type": upstream.headers.get("content-type") || "application/octet-stream",
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=3600",
    })
    const length = Number(upstream.headers.get("content-length"))
    if (upstream.status === 206) {
      for (const name of ["content-range", "content-length"]) {
        const value = upstream.headers.get(name)
        if (value) headers.set(name, value)
      }
      return new NextResponse(upstream.body, { status: 206, headers })
    }
    if (!range) {
      if (Number.isFinite(length) && length > 0) headers.set("Content-Length", String(length))
      return new NextResponse(upstream.body, { status: 200, headers })
    }
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim())
    if (!match || (!match[1] && !match[2]) || !Number.isSafeInteger(length) || length <= 0 || !upstream.body) {
      return new NextResponse("Invalid range", { status: 416, headers: { "Content-Range": `bytes */${length || "*"}` } })
    }
    const suffixLength = match[1] ? 0 : Number(match[2])
    const start = match[1] ? Number(match[1]) : Math.max(0, length - suffixLength)
    const end = match[1] && match[2] ? Math.min(Number(match[2]), length - 1) : length - 1
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= length || end < start || (!match[1] && suffixLength <= 0)) {
      return new NextResponse("Invalid range", { status: 416, headers: { "Content-Range": `bytes */${length}` } })
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${length}`)
    headers.set("Content-Length", String(end - start + 1))
    const reader = upstream.body.getReader()
    let position = 0
    const stream = new ReadableStream<Uint8Array>({
      async pull(controller) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) { controller.close(); return }
          const chunkStart = position
          position += value.length
          if (position <= start) continue
          controller.enqueue(value.subarray(Math.max(0, start - chunkStart), Math.min(value.length, end + 1 - chunkStart)))
          if (position > end) {
            controller.close()
            void reader.cancel()
          }
          return
        }
      },
      cancel() { return reader.cancel() },
    })
    return new NextResponse(stream, { status: 206, headers })
  } catch {
    return new NextResponse("Media fetch failed", { status: 502 })
  }
}
