"use client";

import React, { useTransition } from "react";
import { PaymentSummarySection } from "./payment-summary-section";
import { AddressInputSection } from "./address-input-section";
import { PaymentDetailsSection } from "./payment-details.section";
import BasketStatistic from "../../basket/_components/basket-statistic";
import {
  usePaymentForm,
  PaymentFormValues,
  validateShippingFields,
  validateDigitalPaymentFields,
} from "./payment-form-context";
import { submitPayment } from "../actions";
import { toast } from "sonner";
import { Form } from "@/components/ui/form";
import { useSession } from "next-auth/react";

export const PaymentFormWrapper: React.FC = () => {
  const { form, isDataLoaded, isLoading, basketData, isDigitalOnly } =
    usePaymentForm();
  const [isPending, startTransition] = useTransition();
  const { data: session, update: updateSession } = useSession();

  const onSubmit = (data: PaymentFormValues) => {
    startTransition(async () => {
      try {
        // Use appropriate validation based on basket type
        const validation = isDigitalOnly
          ? validateDigitalPaymentFields(data, basketData)
          : validateShippingFields(data, basketData);

        if (!validation.isValid) {
          // Set form errors
          Object.entries(validation.errors).forEach(([field, message]) => {
            form.setError(field as keyof PaymentFormValues, {
              type: "manual",
              message,
            });
          });
          toast.error(
            isDigitalOnly
              ? "لطفاً اطلاعات پرداخت را تکمیل کنید"
              : "لطفاً اطلاعات ارسال را تکمیل کنید"
          );
          return;
        }

        const result = await submitPayment(
          data,
          basketData,
          session?.accessToken
        );

        if (result.success && result.data) {
          if (!session?.user.full_name) {
            await updateSession({
              user: {
                ...session?.user,
                full_name: data.fullName,
              },
            });
          }
          toast.success("سفارش با موفقیت ایجاد شد");

          // Redirect to payment portal
          if (result.data.payment.terminal_url) {
            // If it's a GET request, navigate directly
            if (result.data.payment.terminal_method?.toUpperCase() === "GET") {
              window.location.href = result.data.payment.terminal_url;
            } else {
              // For POST requests, create a form and submit it
              const form = document.createElement("form");
              form.method = "POST";
              form.action = result.data.payment.terminal_url;
              form.target = "_self";

              // Add terminal parameters as hidden fields
              if (result.data.payment.terminal_params) {
                Object.entries(result.data.payment.terminal_params).forEach(
                  ([key, value]) => {
                    const input = document.createElement("input");
                    input.type = "hidden";
                    input.name = key;
                    input.value = value as string;
                    form.appendChild(input);
                  }
                );
              }

              document.body.appendChild(form);
              form.submit();
              document.body.removeChild(form);
            }
          } else {
            console.error("No payment terminal URL provided");
            toast.error("خطا در انتقال به درگاه پرداخت");
          }
        } else {
          toast.error(result.error || "خطا در پرداخت");
        }
      } catch (error) {
        console.error("Payment error:", error);
        toast.error("خطا در پرداخت");
      }
    });
  };

  if (isLoading || !isDataLoaded) {
    return (
      <main className="mx-auto min-h-screen w-full max-w-7xl px-4">
        <PaymentSummarySection />
        <div className="grid gap-6 py-5 lg:grid-cols-[minmax(0,1fr)_340px]" dir="rtl">
          <div className="flex min-h-72 items-center justify-center rounded-2xl border bg-white">
            <div className="text-center">
              <div className="mx-auto mb-4 size-8 animate-spin rounded-full border-b-2 border-primary"></div>
              <p className="text-sm text-neutral-600">در حال آماده‌سازی پرداخت...</p>
            </div>
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start"><BasketStatistic checkoutMode checkoutPending /></aside>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4">
      <PaymentSummarySection />
      <div className="grid items-start gap-6 py-5 lg:grid-cols-[minmax(0,1fr)_340px]" dir="rtl">
        <section className="min-w-0">
          <Form {...form}>
            <form id="payment-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {!isDigitalOnly && <AddressInputSection />}
              <PaymentDetailsSection />
            </form>
          </Form>
        </section>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <BasketStatistic checkoutMode checkoutPending={isPending} />
        </aside>
      </div>
    </main>
  );
};
