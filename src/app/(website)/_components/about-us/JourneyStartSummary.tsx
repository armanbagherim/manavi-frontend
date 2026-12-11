import { cn } from "@/lib/utils"

type JourneyStartSummaryProps = {
  contentHtml: string
  className?: string
  style?: React.CSSProperties
}

export default function JourneyStartSummary({ contentHtml, className, style }: JourneyStartSummaryProps) {
  return (
    <section className={cn("container mt-4 md:mt-6", className)} dir="rtl" style={style}>
      <div className="rounded-3xl border border-neutral-200/70 bg-white p-5 sm:p-8">
        <h2 className="text-lg font-bold text-neutral-900 sm:text-xl">
          چطور این مسیر آغاز شد؟
        </h2>
        <div
          className="mt-4 prose prose-neutral max-w-none prose-headings:font-bold prose-p:leading-8 text-neutral-700"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </div>
    </section>
  )
}


