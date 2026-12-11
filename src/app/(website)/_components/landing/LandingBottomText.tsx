'use client'

import { useEffect } from 'react'
import { cn } from '@/lib/utils'
import Image from 'next/image'

const LandingBottomText = ({ className }: { className?: string }) => {

  return (
    <section className={cn("pb-16", className)} dir="rtl" data-aos="fade-up">
      <div
        className="relative rounded-[12px] pt-4 md:pt-6 pb-0 text-center shadow-[0_12px_24px_rgba(227,171,80,0.35)]"
        style={{ background: 'linear-gradient(160deg, #F6C66D 0%, #E3AB50 100%)' }}
        aria-label="بنر متن الهام بخش"
      >
        <Image
          src="/assets/landing/podcast-addon.svg"
          alt="Podcast"
          width={60}
          height={60}
          loading="lazy"
          className="absolute left-3 top-3 z-[1] size-8 sm:size-10 md:size-12 lg:size-14"
        />
        <p
          className="text-white leading-relaxed text-2xl md:text-3xl lg:text-4xl font-sayeh"
        >
          آنچه خوبان همه دارند تو یکجا داری
        </p>
      </div>
    </section>
  )
}

export default LandingBottomText


