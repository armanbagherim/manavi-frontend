import { CreditCard } from "lucide-react";
import type { PaymentHistoryItem } from "@/types/payment";
import { toPersianDigits } from "@/components/ui/input";

const PAYMENT_STATUS: Record<string, { label: string; className: string }> = {
  successful: { label: "موفق", className: "bg-emerald-50 text-emerald-700" },
  success: { label: "موفق", className: "bg-emerald-50 text-emerald-700" },
  paid: { label: "موفق", className: "bg-emerald-50 text-emerald-700" },
  ok: { label: "موفق", className: "bg-emerald-50 text-emerald-700" },
  pending: { label: "در انتظار", className: "bg-amber-50 text-amber-700" },
  failed: { label: "ناموفق", className: "bg-red-50 text-red-700" },
  cancelled: { label: "لغو شده", className: "bg-red-50 text-red-700" },
};

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function formatAmount(amount: string | number) {
  const value = Number(amount);
  return Number.isFinite(value)
    ? value.toLocaleString("fa-IR")
    : toPersianDigits(String(amount));
}

function statusOf(status: string) {
  const known = PAYMENT_STATUS[status];
  if (known) return known;
  return {
    label: /[a-z]/i.test(status) ? status : "ثبت شده",
    className: "bg-neutral-100 text-neutral-700",
  };
}

export function PaymentHistoryList({
  payments,
}: {
  payments: PaymentHistoryItem[];
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <CreditCard className="size-5 text-emerald-600" />
        <h2 className="text-xl font-extrabold text-neutral-900">سوابق پرداخت</h2>
      </div>

      {payments.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-6 text-center text-sm text-neutral-500">
          هنوز پرداختی ثبت نکرده‌اید.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {payments.map((payment) => {
            const status = statusOf(payment.status);
            return (
              <div
                key={payment.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200/70 bg-white p-4"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-bold text-neutral-900">
                    {formatAmount(payment.amount)} تومان
                  </span>
                  <span className="text-xs text-neutral-500">
                    {formatDate(payment.created_at)}
                    {payment.description ? ` — ${payment.description}` : ""}
                  </span>
                </div>
                <span
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold ${status.className}`}
                >
                  {status.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
