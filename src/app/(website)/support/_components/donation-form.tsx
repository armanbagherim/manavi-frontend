"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { createDonation } from "@/lib/api/community"
import type { DonationCampaign } from "@/types/community"
import { Check, HeartHandshake, Lock, Wallet } from "lucide-react"

const PRESET_AMOUNTS = [50_000, 100_000, 200_000, 300_000, 500_000]

export default function DonationForm({
  campaigns = [],
}: {
  campaigns?: DonationCampaign[]
} = {}) {
  const { data: sessionData } = useSession()
  const router = useRouter()
  const [amount, setAmount] = useState<string>("")
  const [note, setNote] = useState("")
  const [campaignId, setCampaignId] = useState("")
  const [loading, setLoading] = useState(false)

  const accessToken = sessionData?.accessToken as string | undefined

  useEffect(() => {
    const saved = sessionStorage.getItem("pending-donation")
    if (!saved) return
    try {
      const values = JSON.parse(saved)
      setAmount(values.amount ?? "")
      setNote(values.note ?? "")
      setCampaignId(values.campaignId ?? "")
    } catch {
      // Ignore invalid stale form state.
    } finally {
      sessionStorage.removeItem("pending-donation")
    }
  }, [])

  const handleSubmit = async () => {
    const numericAmount = Number(amount.toString().replace(/[^\d]/g, ""))
    if (!numericAmount || numericAmount < 1000) {
      toast.error("حداقل مبلغ حمایت ۱,۰۰۰ تومان است")
      return
    }
    if (!accessToken) {
      sessionStorage.setItem(
        "pending-donation",
        JSON.stringify({ amount, note, campaignId })
      )
      router.push(`/login?callbackUrl=${encodeURIComponent("/support#donate")}`)
      return
    }
    setLoading(true)
    try {
      const result = await createDonation(
        {
          amount: numericAmount,
          note: note.trim() || undefined,
          campaign: campaignId ? Number(campaignId) : undefined,
        },
        accessToken
      )
      if (result.terminal_url) {
        window.location.href = result.terminal_url
        return
      }
      toast.error(result.msg || "خطا در شروع پرداخت")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "خطا در پرداخت")
    } finally {
      setLoading(false)
    }
  }

  const selectedAmount = Number(amount.replace(/[^\d]/g, ""))
  const selectedCampaign = campaigns.find(
    (item) => String(item.id) === campaignId
  )

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-neutral-200/70 bg-white p-5 shadow-[0_24px_70px_-45px_rgba(14,180,141,0.45)] sm:p-7">
      <div
        className="pointer-events-none absolute -left-16 -top-20 size-48 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-5">
        <div className="flex items-center gap-3 border-b border-neutral-100 pb-5">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <HeartHandshake className="size-5" />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="text-base font-extrabold text-neutral-900">
              مبلغ حمایت را انتخاب کنید
            </h3>
            <p className="text-[11px] leading-6 text-neutral-500">
              هر مبلغی، اندازه یک قدم در این مسیر است.
            </p>
          </div>
        </div>

        {campaigns.length > 0 && (
          <div className="flex flex-col gap-2">
            <label
              htmlFor="donation-campaign"
              className="text-xs font-bold text-neutral-700"
            >
              کمپین حمایتی
              <span className="ms-1 font-normal text-neutral-400">(اختیاری)</span>
            </label>
            <select
              id="donation-campaign"
              value={campaignId}
              onChange={(e) => setCampaignId(e.target.value)}
              className="h-11 rounded-xl border border-neutral-200 bg-neutral-50/50 px-3 text-sm text-neutral-700 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
            >
              <option value="">بدون کمپین (حمایت عمومی)</option>
              {campaigns.map((campaign) => (
                <option key={campaign.id} value={campaign.id}>
                  {campaign.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold text-neutral-700">
            مبالغ پیشنهادی
          </span>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {PRESET_AMOUNTS.map((preset) => {
              const active = selectedAmount === preset
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(String(preset))}
                  aria-pressed={active}
                  className={`flex h-16 flex-col items-center justify-center gap-0.5 rounded-2xl border text-sm font-extrabold transition ${
                    active
                      ? "border-primary bg-primary/5 text-primary-800 shadow-[0_10px_24px_-18px_rgba(14,180,141,0.9)]"
                      : "border-neutral-200 bg-white text-neutral-700 hover:border-primary/40 hover:bg-primary/[0.03]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    {active && <Check className="size-3.5 text-primary" />}
                    {preset.toLocaleString("fa-IR")}
                  </span>
                  <span className="text-[10px] font-medium text-neutral-400">
                    تومان
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="donation-amount"
            className="text-xs font-bold text-neutral-700"
          >
            مبلغ دلخواه
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50/50 px-3 transition focus-within:border-primary focus-within:bg-white focus-within:ring-4 focus-within:ring-primary/10">
            <Wallet className="size-4 shrink-0 text-neutral-400" />
            <Input
              id="donation-amount"
              type="text"
              inputMode="numeric"
              value={amount}
              onChange={(e) =>
                setAmount(e.target.value.replace(/[^\d]/g, ""))
              }
              placeholder="مثلاً ۱۰۰۰۰۰"
              className="h-12 flex-1 border-0 bg-transparent px-0 text-sm font-bold focus-visible:ring-0"
            />
            <span className="shrink-0 text-[11px] font-bold text-neutral-400">
              تومان
            </span>
          </div>
          <span className="text-[10px] text-neutral-400">
            حداقل مبلغ حمایت ۱,۰۰۰ تومان است.
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="donation-note" className="text-xs font-bold text-neutral-700">
            یادداشت
            <span className="ms-1 font-normal text-neutral-400">(اختیاری)</span>
          </label>
          <Textarea
            id="donation-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="پیام یا نیت شما برای این حمایت..."
            className="min-h-[90px] resize-none rounded-2xl border-neutral-200 bg-neutral-50/50 px-3.5 py-3 text-sm leading-7 focus-visible:border-primary focus-visible:ring-primary/15"
            maxLength={500}
          />
        </div>

        <div className="flex flex-col gap-1.5 rounded-2xl bg-primary/[0.05] px-4 py-3">
          <span className="text-[10px] font-medium text-neutral-500">
            خلاصه حمایت
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-neutral-600">
              {selectedCampaign ? selectedCampaign.name : "حمایت عمومی"}
            </span>
            <span className="text-sm font-extrabold text-primary-800">
              {selectedAmount > 0
                ? `${selectedAmount.toLocaleString("fa-IR")} تومان`
                : "مبلغی انتخاب نشده"}
            </span>
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="h-12 w-full rounded-xl bg-primary px-6 text-sm font-bold text-white hover:bg-primary/90"
        >
          <Lock className="size-4" />
          {loading ? "در حال اتصال به درگاه..." : "پرداخت آنلاین"}
        </Button>

        <p className="flex items-center justify-center gap-1.5 text-center text-[10px] leading-5 text-neutral-400">
          <Lock className="size-3" />
          پرداخت از طریق درگاه امن انجام می‌شود و سوابق حمایت شما در پنل
          کاربری ثبت خواهد شد.
        </p>
      </div>
    </div>
  )
}
