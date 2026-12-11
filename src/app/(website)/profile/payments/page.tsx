import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ErrorState } from "@/components/shared";
import { fetchPaymentHistoryServer } from "@/lib/api/payment";
import { PaymentHistoryList } from "./_components/payment-history-list";

export const metadata = {
  title: "سوابق پرداخت",
};

export default async function PaymentsPage() {
  const session = await auth();
  if (!session?.accessToken) {
    redirect("/login");
  }

  let payments;
  try {
    payments = await fetchPaymentHistoryServer(session.accessToken);
  } catch (error) {
    console.error("Failed to fetch payment history:", error);
    return (
      <ErrorState
        title="خطا در بارگذاری سوابق پرداخت"
        description="متأسفانه مشکلی در بارگذاری سوابق پرداخت شما پیش آمده است."
      />
    );
  }

  return <PaymentHistoryList payments={payments} />;
}
