"use client"

import { useEffect, useRef, useState } from "react"
import { AlertCircle, Loader2, Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"

export interface WaveformAudioPlayerProps {
  src: string
  title?: string
  className?: string
  compact?: boolean
  loop?: boolean
  peaks?: number[]
  /** Known duration (seconds) from the API so the seek bar works before any bytes are fetched. */
  durationSeconds?: number | null
  onPlaybackEnded?: () => void
  proxyPlayback?: boolean
}

const BAR_COUNT = 96
const PLACEHOLDER = Array.from({ length: BAR_COUNT }, (_, index) =>
  0.2 + 0.6 * Math.abs(Math.sin(index * 0.37) * Math.cos(index * 0.11))
)
/**
 * Waveform analysis only needs a sample of the track, not the whole file.
 * Reading a bounded prefix keeps page loads from downloading full lectures.
 */
const PEAK_SAMPLE_BYTES = 1_500_000
let activeAudio: HTMLAudioElement | null = null

/** Decoded peaks are cached per track so remounts never re-download the sample. */
const peaksCache = new Map<string, number[]>()
const peaksInFlight = new Map<string, Promise<number[] | null>>()

const mediaUrl = (src: string) =>
  src.startsWith("blob:") || src.startsWith("data:")
    ? src
    : `/api/media?url=${encodeURIComponent(src)}`

async function buildPeaks(src: string): Promise<number[] | null> {
  const isBlob = src.startsWith("blob:") || src.startsWith("data:")
  const response = await fetch(mediaUrl(src), {
    headers: isBlob ? undefined : { Range: `bytes=0-${PEAK_SAMPLE_BYTES - 1}` },
  })
  if (!response.ok || response.status === 416) throw new Error("waveform unavailable")
  const bytes = await response.arrayBuffer()
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioContextClass) throw new Error("audio analysis unavailable")
  const context = new AudioContextClass()
  try {
    const buffer = await context.decodeAudioData(bytes)
    const channel = buffer.getChannelData(0)
    const blockSize = Math.max(1, Math.floor(channel.length / BAR_COUNT))
    const result = Array.from({ length: BAR_COUNT }, (_, index) => {
      const start = index * blockSize
      const end = Math.min(start + blockSize, channel.length)
      const step = Math.max(1, Math.floor((end - start) / 100))
      let peak = 0
      for (let i = start; i < end; i += step) peak = Math.max(peak, Math.abs(channel[i]))
      return peak
    })
    const maximum = Math.max(...result, 0.0001)
    return result.map((value) => value / maximum)
  } finally {
    void context.close()
  }
}

/** Loads (or reuses) the peak sample. Returns null when analysis is not possible. */
function loadPeaks(src: string): Promise<number[] | null> {
  const cached = peaksCache.get(src)
  if (cached) return Promise.resolve(cached)

  const pending = peaksInFlight.get(src)
  if (pending) return pending

  const request = buildPeaks(src)
    .then((peaks) => {
      if (peaks) peaksCache.set(src, peaks)
      return peaks
    })
    .catch(() => null)
    .finally(() => peaksInFlight.delete(src))

  peaksInFlight.set(src, request)
  return request
}

function formatTime(value: number) {
  if (!Number.isFinite(value) || value < 0) return "۰:۰۰"
  const seconds = Math.floor(value)
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const clock = hours
    ? `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`
    : `${minutes}:${String(seconds % 60).padStart(2, "0")}`
  return clock.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)])
}

export default function WaveformAudioPlayer({
  src,
  title,
  className,
  compact = false,
  loop = false,
  peaks,
  durationSeconds,
  onPlaybackEnded,
  proxyPlayback = false,
}: WaveformAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const peaksRequestedRef = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [error, setError] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [waveform, setWaveform] = useState<number[]>(PLACEHOLDER)

  const knownDuration =
    typeof durationSeconds === "number" && durationSeconds > 0
      ? durationSeconds
      : 0

  useEffect(() => {
    setPlaying(false)
    setWaiting(false)
    setError(false)
    setCurrentTime(0)
    setDuration(knownDuration)
    setPlaybackRate(1)
    if (audioRef.current) audioRef.current.playbackRate = 1
    peaksRequestedRef.current = false

    if (peaks?.length) {
      setWaveform(peaks)
      return
    }

    const cached = peaksCache.get(src)
    if (cached) {
      setWaveform(cached)
      return
    }
    setWaveform(PLACEHOLDER)
    // Intentionally no fetch here: the sample is only downloaded once playback starts.
  }, [src, peaks, knownDuration])

  useEffect(() => {
    const audio = audioRef.current
    return () => {
      if (activeAudio === audio) activeAudio = null
    }
  }, [])

  const ensureWaveform = () => {
    if (peaks?.length || peaksRequestedRef.current) return
    peaksRequestedRef.current = true
    void loadPeaks(src).then((result) => {
      if (result?.length) setWaveform(result)
    })
  }

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      return
    }
    ensureWaveform()
    try {
      setError(false)
      await audio.play()
    } catch {
      setError(true)
    }
  }

  const changePlaybackRate = (rate: number) => {
    setPlaybackRate(rate)
    if (audioRef.current) audioRef.current.playbackRate = rate
  }

  const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0

  if (!src) return null
  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-2 rounded-2xl border border-primary/15 bg-white p-3", className)} dir="rtl">
      <audio
        ref={audioRef}
        src={proxyPlayback ? mediaUrl(src) : src}
        preload="none"
        loop={loop}
        onPlay={(event) => {
          const audio = event.currentTarget
          if (activeAudio && activeAudio !== audio) activeAudio.pause()
          activeAudio = audio
          setPlaying(true)
        }}
        onPause={() => setPlaying(false)}
        onWaiting={() => setWaiting(true)}
        onPlaying={() => setWaiting(false)}
        onCanPlay={() => setWaiting(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onProgress={(event) => {
          const audio = event.currentTarget
          if (!Number.isFinite(audio.duration) && audio.seekable.length) {
            const end = audio.seekable.end(audio.seekable.length - 1)
            if (Number.isFinite(end) && end > 0) setDuration((current) => Math.max(current, end))
          }
        }}
        onLoadedMetadata={(event) => {
          const value = event.currentTarget.duration
          if (Number.isFinite(value) && value > 0) setDuration(value)
        }}
        onDurationChange={(event) => {
          const value = event.currentTarget.duration
          if (Number.isFinite(value) && value > 0) setDuration(value)
        }}
        onEnded={(event) => { if (activeAudio === event.currentTarget) activeAudio = null; setPlaying(false); onPlaybackEnded?.() }}
        onError={() => { setError(true); setWaiting(false); setPlaying(false) }}
      />
      {title && <span className="truncate text-xs font-bold text-neutral-700">{title}</span>}
      <div className="flex min-w-0 items-center gap-3">
        <button type="button" onClick={togglePlayback} aria-label={playing ? "توقف صوت" : "پخش صوت"} className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
          {waiting ? <Loader2 className="size-4 animate-spin" /> : playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
        <div className="relative min-w-0 flex-1" dir="ltr">
          <div aria-hidden="true" className={cn("pointer-events-none flex items-center gap-[2px] overflow-hidden", compact ? "h-9" : "h-14")}>
            {Array.from({ length: BAR_COUNT }, (_, index) => {
              const peak = waveform[Math.min(waveform.length - 1, Math.floor(index * waveform.length / BAR_COUNT))] || 0
              return <span key={index} className={cn("min-w-0 flex-1 rounded-full", index / BAR_COUNT < progress ? "bg-primary" : "bg-primary/25")} style={{ height: `${Math.max(12, Math.min(100, peak * 100))}%` }} />
            })}
          </div>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step="any"
            value={Math.min(currentTime, duration)}
            disabled={!duration}
            aria-label="جابه‌جایی در فایل صوتی"
            aria-valuetext={`${formatTime(currentTime)} از ${formatTime(duration)}`}
            onChange={(event) => {
              const audio = audioRef.current
              if (!audio || !duration) return
              const next = Number(event.target.value)
              audio.currentTime = next
              setCurrentTime(next)
            }}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0 focus-visible:opacity-100 disabled:cursor-not-allowed"
          />
        </div>
        <span dir="ltr" className="shrink-0 text-[11px] tabular-nums text-neutral-500">{formatTime(currentTime)} / {formatTime(duration)}</span>
      </div>
      <div className="flex items-center justify-end gap-1" role="group" aria-label="سرعت پخش">
        {[1, 1.5, 2].map((rate) => (
          <button
            key={rate}
            type="button"
            aria-pressed={playbackRate === rate}
            onClick={() => changePlaybackRate(rate)}
            className={cn(
              "rounded-md px-2 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              playbackRate === rate ? "bg-primary text-white" : "text-neutral-600 hover:bg-primary/10"
            )}
          >
            {rate}×
          </button>
        ))}
      </div>
      {error && <span role="alert" className="inline-flex items-center gap-1 text-xs text-red-600"><AlertCircle className="size-4" /> پخش فایل ممکن نیست. لطفاً دوباره تلاش کنید.</span>}
    </div>
  )
}
