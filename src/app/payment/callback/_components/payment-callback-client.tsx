"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { SuccessState, ErrorState } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { CheckedSuccessIcon, PaymentCancelIcon } from "@/icons";

interface PaymentCallbackClientProps {
  status: string;
  txId?: string;
}

export function PaymentCallbackClient({
  status,
  txId,
}: PaymentCallbackClientProps) {
  const { status: sessionStatus } = useSession();
  const [countdown, setCountdown] = useState(30);

  const handleSuccessRedirect = () => {
    window.location.href = "/profile/orders";
  };

  const handleFailureRedirect = () => {
    window.location.href = "/basket";
  };

  const handleCancelRedirect = () => {
    window.location.href = "/";
  };

  // Countdown timer effect for success state
  useEffect(() => {
    if (status.toLowerCase() === "success" && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);

      return () => clearTimeout(timer);
    } else if (status.toLowerCase() === "success" && countdown === 0) {
      handleSuccessRedirect();
    }
  }, [status, countdown]);

  // Show loading state while session is being refreshed
  if (sessionStatus === "loading") {
    return (
      <div className="container min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  if (status.toLowerCase() === "success") {
    return (
      <div className="container min-h-screen flex flex-col">
        <div className="w-full bg-gray-100 rounded-lg flex justify-center relative  gap-12 items-center px-4 py-3">
          <p className="font-medium">پرداخت</p>
          <Button
            size={"icon"}
            variant={"ghost"}
            onClick={() => (window.location.href = "/profile/orders")}
            className="absolute left-4 hover:bg-transparent"
          >
            <X className="size-5" />
          </Button>
        </div>
        <SuccessState
          className="flex-1 flex items-center justify-center"
          title="پرداخت شما با موفقیت انجام شد"
          description={`کد پیگیری: ${txId || "نامشخص"}`}
          buttonText="مشاهده سفارشات"
          onAction={handleSuccessRedirect}
          icon={<CheckedSuccessIcon size={120} />}
          countdown={countdown}
        />
      </div>
    );
  }

  return (
    <div className="container min-h-screen flex flex-col">
      <div className="w-full bg-gray-100 rounded-lg flex justify-center relative  gap-12 items-center px-4 py-3">
        <p className="font-medium">پرداخت</p>
        <Button
          size={"icon"}
          variant={"ghost"}
          onClick={() => (window.location.href = "/basket")}
          className="absolute left-4 hover:bg-transparent"
        >
          <X className="size-5" />
        </Button>
      </div>
      <ErrorState
        className="flex-1 flex items-center justify-center"
        title="تراکنش ناموفق بود"
        description={`شماره تراکنش: ${txId || "نامشخص"}`}
        buttonText="بازگشت به سبد خرید"
        onRetry={handleFailureRedirect}
        onCancel={handleCancelRedirect}
        cancelButtonText="انصراف"
        icon={<PaymentCancelIcon size={120} />}
      />
    </div>
  );
}
