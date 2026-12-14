import Link from "next/link"
import Image from "next/image"
import { cn, formatNumber } from "@/lib/utils"
import routes from "@/constants/routes"
import { ChevronLeft, HeartHandshake, Target } from "lucide-react"
import { SectionEmptyState, SectionHeader } from "../intro/SectionHeader"

interface DonationCampaign {
  id: number
  name: string
  description?: string
  target_amount?: string | number
  raised_amount?: string | number
  progress_percent?: string | number
  image?: string | null
  is_active?: boolean
}

interface LandingDonationCampaignsProps {
  campaigns: DonationCampaign[]
  className?: string
}

export default function LandingDonationCampaigns({
  campaigns,
  className,
}: LandingDonationCampaignsProps) {
  const items = Array.isArray(campaigns)
    ? campaigns.filter((campaign) => campaign.is_active !== false).slice(0, 3)
    : []

  return (
    <section
      className={cn("container flex flex-col gap-7", className)}
      dir="rtl"
      data-aos="fade-up"
      aria-label="کمپین های حمایتی"
    >
      <SectionHeader
        icon={HeartHandshake}
        eyebrow="همراهی و حمایت"
        title="کمپین‌های حمایتی جاری"
        description="با مشارکت در کمپین‌ها، همراه این مسیر باشید."
        href={routes.support}
        ctaLabel="حمایت مالی"
      />

      {items.length === 0 ? (
        <SectionEmptyState
          icon={HeartHandshake}
          title="کمپین فعالی در حال حاضر نیست"
          description="هر زمان کمپین تازه‌ای آغاز شود، همین‌جا نمایش داده می‌شود. از صفحه حمایت مالی می‌توانید همراه ما باشید."
          href={routes.support}
          ctaLabel="صفحه حمایت مالی"
        />
      ) : (
        <div className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {items.map((campaign) => {
            const hasGoal =
              campaign.target_amount != null && Number(campaign.target_amount) > 0
            const percent = hasGoal
              ? Math.min(100, Math.max(0, Number(campaign.progress_percent) || 0))
              : 0

            return (
              <article
                key={campaign.id}
                className="group relative flex min-w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-neutral-200/70 bg-white shadow-[0_20px_60px_-48px_rgba(14,180,141,0.55)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_30px_70px_-38px_rgba(14,180,141,0.45)] motion-reduce:hover:translate-y-0 sm:min-w-0 sm:shrink md:min-w-0"
              >
                <div className="relative h-36 overflow-hidden bg-primary-900">
                  {campaign.image ? (
                    <Image
                      src={campaign.image}
                      alt={campaign.name}
                      fill
                      sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 85vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-900 via-primary-800 to-primary">
                      <span
                        className="absolute -left-10 -top-10 size-32 rounded-full bg-white/10 blur-2xl"
                        aria-hidden="true"
                      />
                      <HeartHandshake
                        className="relative size-9 text-white/85"
                        aria-hidden="true"
                      />
                    </div>
                  )}

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0"
                    aria-hidden="true"
                  />
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/90 px-2.5 py-1 text-[10px] font-bold text-neutral-700 backdrop-blur-sm">
                    <HeartHandshake className="size-3" aria-hidden="true" />
                    فرصت همراهی
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="text-sm font-extrabold leading-6 text-neutral-900">
                    {campaign.name}
                  </h3>
                  {campaign.description ? (
                    <p className="line-clamp-2 text-xs leading-6 text-neutral-500">
                      {campaign.description}
                    </p>
                  ) : null}

                  <div className="mt-auto flex flex-col gap-2.5 pt-1">
                    {hasGoal && (
                      <>
                        <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500">
                          <span>
                            <span className="font-bold text-neutral-800">
                              {formatNumber(Number(campaign.raised_amount) || 0)}
                            </span>{" "}
                            تومان جمع‌آوری شده
                          </span>
                          <span
                            dir="ltr"
                            className="rounded-full bg-primary/10 px-2 py-0.5 font-bold text-primary-800"
                          >
                            {formatNumber(Math.round(percent))}٪
                          </span>
                        </div>
                        <div
                          className="relative h-2 overflow-hidden rounded-full bg-neutral-100"
                          role="progressbar"
                          aria-valuenow={Math.round(percent)}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`پیشرفت کمپین ${campaign.name}`}
                        >
                          <span
                            className="absolute inset-y-0 right-0 rounded-full bg-gradient-to-l from-primary to-primary-400"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      <p className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400">
                        <Target className="size-3" aria-hidden="true" />
                        هدف: {formatNumber(Number(campaign.target_amount))} تومان
                      </p>
                      </>
                    )}

                    <Link
                      href={routes.support}
                      className="group/link mt-1 inline-flex h-11 items-center justify-between gap-2 rounded-xl bg-neutral-50 px-3.5 text-xs font-bold text-neutral-700 ring-1 ring-neutral-200/70 transition-all duration-300 hover:bg-primary hover:text-white hover:ring-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2"
                    >
                      حمایت از این کمپین
                      <ChevronLeft
                        className="size-4 transition-transform duration-300 group-hover/link:-translate-x-0.5 motion-reduce:group-hover/link:translate-x-0"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
