'use client'

import { cn, formatNumber } from '@/lib/utils'
import type { LandingPageStatisticDto } from '@/app/(website)/actions'
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'

type StatsDto = {
  stats: StatDto[]
  className?: string
  style?: CSSProperties
}

type StatDto = LandingPageStatisticDto & {
  className?: string
  aosDelay?: number
}

const Stat = ({ title, value, className, aosDelay }: StatDto) => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [animatedValue, setAnimatedValue] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  const normalizeDigitsToEnglish = (input: string) => {
    const persianDigits = '۰۱۲۳۴۵۶۷۸۹'
    const arabicDigits = '٠١٢٣٤٥٦٧٨٩'

    return input.replace(/[۰-۹٠-٩]/g, (digit) => {
      const persianIndex = persianDigits.indexOf(digit)
      if (persianIndex >= 0) return String(persianIndex)

      const arabicIndex = arabicDigits.indexOf(digit)
      if (arabicIndex >= 0) return String(arabicIndex)

      return digit
    })
  }

  const toPersianDigits = (input: string) => {
    const persianDigits = '۰۱۲۳۴۵۶۷۸۹'
    return input.replace(/\d/g, (d) => persianDigits[Number(d)] ?? d)
  }

  const parsed = useMemo(() => {
    const raw = String(value ?? '').trim()

    // support "+1200" and also "1200+"; per requirement, we show "+" after counting
    const hasPlusPrefix = raw.startsWith('+')
    const hasPlusSuffix = raw.endsWith('+')
    const plusSuffix = hasPlusPrefix || hasPlusSuffix ? '+' : ''

    const withoutPlus = raw.replace(/^\+/, '').replace(/\+$/, '').trim()
    const normalized = normalizeDigitsToEnglish(withoutPlus)

    // allow common thousands separators: "," "،" "٬" and spaces
    const digitsOnly = normalized.replace(/[,\s،٬٫]/g, '')

    const isPlainInteger = /^\d+$/.test(digitsOnly)
    const numericValue = isPlainInteger ? Number(digitsOnly) : null

    return {
      raw,
      numericValue,
      plusSuffix,
      shouldAnimate: numericValue !== null,
    }
  }, [value])

  const finalDisplayValue = useMemo(() => {
    if (!parsed.shouldAnimate || parsed.numericValue === null) {
      // Best-effort Persian digits even for non-numeric strings like "1200 نفر"
      return toPersianDigits(normalizeDigitsToEnglish(parsed.raw))
    }

    return `${formatNumber(parsed.numericValue)}${parsed.plusSuffix}`
  }, [parsed, value])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return

    const handleChange = () => setPrefersReducedMotion(Boolean(mq.matches))
    handleChange()

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', handleChange)
      return () => mq.removeEventListener('change', handleChange)
    }

    // Safari fallback
    // eslint-disable-next-line deprecation/deprecation
    mq.addListener(handleChange)
    // eslint-disable-next-line deprecation/deprecation
    return () => mq.removeListener(handleChange)
  }, [])

  useEffect(() => {
    setHasStarted(false)
    setIsComplete(false)
    setAnimatedValue(0)
  }, [value])

  useEffect(() => {
    if (!parsed.shouldAnimate) return
    if (!containerRef.current) return
    if (hasStarted) return

    const el = containerRef.current
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry?.isIntersecting) return
        setHasStarted(true)
        observer.disconnect()
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [parsed.shouldAnimate, hasStarted])

  useEffect(() => {
    if (!parsed.shouldAnimate || parsed.numericValue === null) return
    if (!hasStarted) return

    const target = parsed.numericValue

    if (prefersReducedMotion) {
      setAnimatedValue(target)
      setIsComplete(true)
      return
    }

    setIsComplete(false)

    // Small numbers animate a bit faster; big numbers a bit slower (bounded).
    const durationMs = Math.min(1800, Math.max(700, Math.round(900 + target / 50)))

    let rafId = 0
    let startTime: number | null = null

    const tick = (now: number) => {
      if (startTime === null) startTime = now
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / durationMs)

      const nextValue = Math.floor(progress * target)
      setAnimatedValue(nextValue)

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        setAnimatedValue(target)
        setIsComplete(true)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [parsed.shouldAnimate, parsed.numericValue, parsed.plusSuffix, hasStarted, prefersReducedMotion])

  const displayValue = useMemo(() => {
    if (!parsed.shouldAnimate || parsed.numericValue === null) return finalDisplayValue

    const suffix = isComplete ? parsed.plusSuffix : ''
    return `${formatNumber(animatedValue)}${suffix}`
  }, [animatedValue, finalDisplayValue, isComplete, parsed.numericValue, parsed.plusSuffix, parsed.shouldAnimate])

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-neutral-200/70 bg-white p-5 shadow-sm transition-shadow hover:shadow-md",
        className
      )}
      dir="rtl"
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      aria-label={`${finalDisplayValue} ${title}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div dir="ltr" className="text-3xl font-extrabold leading-none text-neutral-900 sm:text-4xl">
            {displayValue}
          </div>
          <div className="mt-3 text-sm font-medium leading-6 text-neutral-500">
            {title}
          </div>
        </div>
        <div className="mt-1 h-10 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
      </div>
    </div>
  )
}

const Stats = ({ stats, className, style }: StatsDto) => {
  return (
    <section style={style} className={cn("container pt-0 pb-0", className)}>
      <div className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <Stat
            key={stat.title}
            title={stat.title}
            value={stat.value}
            className="w-full min-w-[220px] shrink-0 sm:min-w-0"
            aosDelay={idx * 80}
          />
        ))}
      </div>
    </section>
  )
}

export default Stats