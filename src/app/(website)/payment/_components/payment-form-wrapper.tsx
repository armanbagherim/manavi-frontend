"use client";

import React, { useTransition } from "react";
import { PaymentSummarySection } from "./payment-summary-section";
import { Separator } from "@/components/ui/separator";
import { AddressInputSection } from "./address-input-section";
import { PaymentDetailsSection } from "./payment-details.section";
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

  const handleSubmit = () => {
    form.handleSubmit(onSubmit)();
  };

  if (isLoading || !isDataLoaded) {
    return (
      <main className="container min-h-screen -mt-6 flex flex-col gap-4">
        <PaymentSummarySection />
        <Separator className="bg-neutral-400" />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0eb48d] mx-auto mb-4"></div>
            <p className="text-gray-600">در حال بارگذاری اطلاعات...</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="container min-h-screen -mt-6 flex flex-col gap-4">
      <PaymentSummarySection />
      <Separator className="bg-neutral-400" />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
            {/* Only show address input section for physical items */}
            {!isDigitalOnly && <AddressInputSection />}
            <PaymentDetailsSection
              isPending={isPending}
              onSubmit={handleSubmit}
            />
          </div>
        </form>
      </Form>
    </main>
  );
};
