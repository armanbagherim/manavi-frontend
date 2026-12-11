"use client"

import { VideoPlayer } from "@/components/media"

export default function AboutUsContent({ contentHtml, video }: { contentHtml: string, video: string }) {
  return (
    <section className="container" dir="rtl">
      <div className="rounded-3xl border border-neutral-200/70 bg-white p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8 items-start">
          <div className="order-1">
            <h2 className="text-lg font-bold text-neutral-900 sm:text-xl">
              چند دقیقه‌ای با علیرضا عبدی..
            </h2>
            <div
              className="mt-4 prose prose-neutral max-w-none prose-headings:font-bold prose-p:leading-8 text-neutral-700"
              dangerouslySetInnerHTML={{ __html: contentHtml }}
            />
          </div>

          <div className="order-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-100">
              <VideoPlayer src={video} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}