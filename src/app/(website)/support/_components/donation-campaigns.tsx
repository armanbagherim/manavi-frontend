"use client"

import { useState } from "react"
import type { DonationCampaign } from "@/types/community"
import { cn } from "@/lib/utils"
import { ArrowLeft, HeartHandshake, Target } from "lucide-react"

function formatAmount(value: string | null) {
  const num = Number(value)
  return num ? num.toLocaleString("fa-IR") : "۰"
}

function CampaignDescription({
  campaignId,
  text,
}: {
  campaignId: number
  text: string
}) {
  const [expanded, setExpanded] = useState(false)
  const canExpand = text.length > 300

  return (
    <div className="flex flex-col items-start gap-2">
      <p
        id={`campaign-description-${campaignId}`}
        className={cn(
          "whitespace-pre-line text-sm leading-7 text-neutral-600",
          canExpand && !expanded && "line-clamp-5",
        )}
      >
        {text}
      </p>
      {canExpand && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={`campaign-description-${campaignId}`}
          onClick={() => setExpanded((value) => !value)}
          className="text-xs font-bold text-primary-800 underline-offset-4 hover:underline"
        >
          {expanded ? "مشاهده کمتر" : "مشاهده بیشتر"}
        </button>
      )}
    </div>
  )
}

export default function DonationCampaigns({
  campaigns,
}: {
  campaigns: DonationCampaign[]
}) {
  if (campaigns.length === 0) {
    return (
      <section className="mt-12">
        <div className="mb-5 flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
            <Target className="size-3.5" />
            کمپین‌های حمایتی
          </span>
          <h2 className="text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
            کمپین‌های حمایتی
          </h2>
        </div>
        <div className="flex flex-col items-center gap-3 rounded-[28px] border border-dashed border-primary/25 bg-primary/[0.03] px-6 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
            <HeartHandshake className="size-5" />
          </span>
          <div className="flex max-w-md flex-col gap-1">
            <h3 className="text-sm font-extrabold text-neutral-900">
              در حال حاضر کمپین فعالی وجود ندارد
            </h3>
            <p className="text-xs leading-6 text-neutral-500">
              می‌توانید مستقیم از فرم زیر حمایت خود را ثبت کنید.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mt-12">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
            <Target className="size-3.5" />
            کمپین‌های حمایتی
          </span>
          <h2 className="text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
            همراهی با کمپین‌های در حال اجرا
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-neutral-500">
            یکی از کمپین‌ها را انتخاب کنید و پیشرفت آن را همراه با دیگران
            جلو ببرید.
          </p>
        </div>
        <a
          href="#donate"
          className="inline-flex w-fit items-center gap-1 text-xs font-bold text-primary-800 transition hover:gap-2"
        >
          مشارکت در کمپین
          <ArrowLeft className="size-4" />
        </a>
      </div>

      <div className="flex flex-col gap-5">
        {campaigns.map((campaign) => {
          const hasGoal =
            campaign.target_amount != null && Number(campaign.target_amount) > 0
          const percent = hasGoal
            ? Math.min(100, Math.max(0, Number(campaign.progress_percent) || 0))
            : 0
          const imageSrc = campaign.image_url || campaign.image
          return (
            <article
              key={campaign.id}
              dir="rtl"
              className="group flex w-full flex-col overflow-hidden rounded-[28px] border border-neutral-200/70 bg-white shadow-[0_18px_50px_-42px_rgba(15,23,42,0.35)] transition duration-300 hover:border-primary/30 hover:shadow-[0_30px_70px_-42px_rgba(14,180,141,0.45)] md:flex-row"
            >
              <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-neutral-100 md:aspect-auto md:min-h-[280px] md:w-[40%]">
                {imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageSrc}
                    alt={campaign.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary-800 via-primary-700 to-primary">
                    <HeartHandshake className="size-10 text-white/70" />
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-neutral-950/60 to-transparent"
                  aria-hidden="true"
                />
                {hasGoal && (
                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-primary-800 backdrop-blur">
                    {percent.toLocaleString("fa-IR")}% تکمیل
                  </span>
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-3 p-5 sm:p-6">
                <h3 className="line-clamp-2 text-base font-extrabold leading-7 text-neutral-900">
                  {campaign.name}
                </h3>
                {campaign.description && (
                  <CampaignDescription
                    campaignId={campaign.id}
                    text={campaign.description}
                  />
                )}

                <div className="mt-auto flex flex-col gap-3 border-t border-neutral-100 pt-4">
                  {hasGoal && (
                    <>
                      <div className="flex flex-col gap-1.5">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-l from-primary-700 to-primary-500"
                            style={{ width: `${percent}%` }}
                            role="progressbar"
                            aria-valuenow={percent}
                            aria-valuemin={0}
                            aria-valuemax={100}
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2 text-[10px] text-neutral-400">
                          <span>
                            هدف:{" "}
                            <span className="font-bold text-neutral-600">
                              {formatAmount(campaign.target_amount)} تومان
                            </span>
                          </span>
                          <span className="font-bold text-primary-800">
                            {percent.toLocaleString("fa-IR")}%
                          </span>
                        </div>
                      </div>
                      <div className="flex items-end justify-between gap-2">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-neutral-400">
                            جمع‌آوری شده
                          </span>
                          <span className="text-sm font-extrabold text-neutral-900">
                            {formatAmount(campaign.raised_amount)}{" "}
                            <span className="text-[10px] font-medium text-neutral-400">
                              تومان
                            </span>
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                  <a
                    href="#donate"
                    className="inline-flex h-10 items-center gap-1 rounded-xl border border-primary/20 bg-primary/5 px-3 text-[11px] font-bold text-primary-800 transition hover:bg-primary/10"
                  >
                    حمایت
                    <ArrowLeft className="size-3.5" />
                  </a>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
