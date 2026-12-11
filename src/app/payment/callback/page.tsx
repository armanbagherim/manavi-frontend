import { redirect } from "next/navigation";
import { ErrorState } from "@/components/shared";
import { PaymentCallbackClient } from "./_components/payment-callback-client";

interface PaymentCallbackPageProps {
  searchParams: Promise<{ status?: string; txId?: string }>;
}

export default async function PaymentCallbackPage({
  searchParams,
}: PaymentCallbackPageProps) {
  const params = await searchParams;
  const status = params.status;
  const txId = params.txId;

  if (!status) {
    return (
      <div className="container min-h-screen -mt-6 flex items-center justify-center">
        <ErrorState
          title="خطا در پردازش"
          description="اطلاعات پرداخت یافت نشد. لطفاً دوباره تلاش کنید."
          buttonText="بازگشت به سبد خرید"
          onRetry={() => redirect("/basket")}
        />
      </div>
    );
  }

  return <PaymentCallbackClient status={status} txId={txId} />;
}
