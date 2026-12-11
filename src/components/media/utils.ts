/** Convert common embedded video URLs into Vidstack provider sources. */
export function toVidstackSrc(input?: string | null): string {
  const url = (input || "").trim()
  if (!url) return ""

  try {
    const parsed = new URL(url)

    if (
      parsed.hostname === "youtu.be" ||
      parsed.hostname === "www.youtu.be" ||
      parsed.hostname.endsWith("youtube.com")
    ) {
      const id =
        parsed.searchParams.get("v") ||
        parsed.pathname.match(/\/(?:embed|shorts|live)\/([^/?#]+)/)?.[1] ||
        (parsed.hostname === "youtu.be"
          ? parsed.pathname.slice(1).split("/")[0]
          : null)
      if (id) return `youtube/${id}`
    }

    if (parsed.hostname.endsWith("vimeo.com")) {
      const id = parsed.pathname.match(/\/(?:video\/)?(\d+)/)?.[1]
      if (id) return `vimeo/${id}`
    }
  } catch {
    // Not an absolute URL — let Vidstack handle it as a direct file source.
  }

  return url
}

/** Persian-localised mm:ss / h:mm:ss clock. */
export function formatClock(seconds?: number | null): string {
  if (!Number.isFinite(seconds) || (seconds ?? 0) < 0) return "۰:۰۰"
  const total = Math.floor(seconds as number)
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const secs = total % 60
  const pad = (value: number) => String(value).padStart(2, "0")
  const clock = hours > 0
    ? `${hours}:${pad(minutes)}:${pad(secs)}`
    : `${minutes}:${pad(secs)}`
  return clock.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)])
}
