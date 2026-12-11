interface OurMissionProps {
  contentHtml: string
}

export default function OurMission({ contentHtml }: OurMissionProps) {
  return (
    <section className="container" dir="rtl">
      <div className="rounded-3xl border border-neutral-200/70 bg-white p-5 sm:p-8">
        <h2 className="text-lg font-bold text-neutral-900 sm:text-xl">ماموریت ما</h2>
        <div
          className="mt-4 prose prose-neutral max-w-none prose-headings:font-bold prose-p:leading-8 text-neutral-700"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </div>
    </section>
  )
}