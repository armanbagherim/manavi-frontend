"use client"

import React, { JSX, useEffect, useState } from "react"
import { Button } from "../../../../components/ui/button"
import { Card, CardContent } from "../../../../components/ui/card"
import {
  RadioGroup,
  RadioGroupItem,
} from "../../../../components/ui/radio-group"
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "../../../../components/ui/form"
import { usePaymentForm } from "./payment-form-context"
import Image from "next/image"
import { Check } from "lucide-react"
import { cn, formatNumber } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"

interface PaymentDetailsSectionProps {
  isPending?: boolean
  onSubmit?: () => void
}

export const PaymentDetailsSection = ({
  isPending = false,
  onSubmit,
}: PaymentDetailsSectionProps): JSX.Element => {
  const {
    form,
    paymentMethods,
    triggerPreviewUpdate,
    isOrderPreviewLoading,
    isFormInitialized,
    orderPreviewData,
    isPreviewReady,
    isDigitalOnly,
  } = usePaymentForm()
  const [isApplyingDiscount, setIsApplyingDiscount] = useState(false)
  const [appliedDiscountCode, setAppliedDiscountCode] = useState<string>("")
  const [discountInputValue, setDiscountInputValue] = useState<string>("")

  // Initialize discount code state from form if it exists
  useEffect(() => {
    const currentDiscountCode = form.watch("discountCode")
    if (currentDiscountCode && currentDiscountCode.trim()) {
      setAppliedDiscountCode(currentDiscountCode.trim())
      setDiscountInputValue(currentDiscountCode.trim())
    }
  }, [form])

  // Get the selected payment method
  const selectedPaymentMethod = form.watch("paymentGateway")

  // Call order preview when payment method changes
  useEffect(() => {
    const selectedShippingMethod = form.watch("shippingMethod")

    // For digital items, we only need payment method
    if (isDigitalOnly) {
      if (
        selectedPaymentMethod &&
        paymentMethods?.length &&
        isFormInitialized
      ) {
        triggerPreviewUpdate()
      }
    } else {
      // For physical items, we need both payment and shipping methods
      if (
        selectedPaymentMethod &&
        selectedShippingMethod &&
        paymentMethods?.length &&
        isFormInitialized
      ) {
        triggerPreviewUpdate()
      }
    }
  }, [
    selectedPaymentMethod,
    paymentMethods,
    triggerPreviewUpdate,
    isFormInitialized,
    form,
    isDigitalOnly,
  ])

  // Get form values for dynamic summary
  const formValues = form.watch()
  const selectedShippingMethod = form.watch("shippingMethod")

  // Check if we should show loading state for preview section
  const shouldShowPreviewLoading = isDigitalOnly
    ? selectedPaymentMethod && (isOrderPreviewLoading || !isPreviewReady)
    : selectedShippingMethod &&
    selectedPaymentMethod &&
    (isOrderPreviewLoading || !isPreviewReady)

  const summaryItems = [
    {
      label: "مبلغ سبد خرید",
      amount: formValues.basketTotal,
      currency: "تومان",
      highlighted: true,
    },
    {
      label: "تخفیف",
      amount: formValues.discount,
      currency: "تومان",
      highlighted: false,
    },
    // Only show shipping cost for physical items
    ...(isDigitalOnly
      ? []
      : [
        {
          label: "هزینه ارسال",
          amount: formValues.shippingCost,
          currency: "تومان",
          highlighted: true,
        },
      ]),
  ]

  // Function to apply discount code
  const handleApplyDiscount = async () => {
    if (!discountInputValue.trim()) return

    // Client-side validation
    if (discountInputValue.trim().length < 3) {
      form.setError("discountCode", {
        type: "manual",
        message: "کد تخفیف باید حداقل ۳ کاراکتر باشد",
      })
      return
    }

    setIsApplyingDiscount(true)
    // Clear any existing discount code errors before making the request
    form.clearErrors("discountCode")

    try {
      // Set the discount code in the form
      form.setValue("discountCode", discountInputValue.trim())
      // Apply the discount code
      setAppliedDiscountCode(discountInputValue.trim())
      await triggerPreviewUpdate()
    } catch (error) {
      // If there's an error, clear the applied discount
      setAppliedDiscountCode("")
      form.setValue("discountCode", "")
    } finally {
      setIsApplyingDiscount(false)
    }
  }

  // Function to remove discount code
  const handleRemoveDiscount = async () => {
    setIsApplyingDiscount(true)
    try {
      // Clear the discount code from form and state
      form.setValue("discountCode", "")
      setAppliedDiscountCode("")
      setDiscountInputValue("")
      await triggerPreviewUpdate()
    } finally {
      setIsApplyingDiscount(false)
    }
  }

  return (
    <Card className="w-full bg-transparent rounded-2xl border border-accent p-3">
      <CardContent className="p-0">
        <div className="flex items-center justify-center pl-0 pr-2 py-1 w-full">
          <div className="flex flex-col items-end gap-5 pl-1 pr-0 py-2 flex-1 w-full">
            <header className="flex items-center w-full">
              <div className="inline-flex items-center justify-center gap-2.5 p-2 rounded-2xl">
                <Image
                  className="w-6 h-6"
                  alt="Vuesax linear card"
                  src="https://c.animaapp.com/meh1vmtprqwijh/img/vuesax-linear-card-pos.svg"
                  width={24}
                  height={24}
                />
              </div>
              <div className="font-semibold text-[#1a1a1a] tracking-[0]">
                شیوه پرداخت
              </div>
            </header>

            <div className="flex flex-col items-start gap-7 w-full">
              <section className="flex flex-col items-start gap-5 w-full">
                <div className="flex items-center px-0 py-1 border-b border-[#cccccc] w-full">
                  <p className="font-medium text-[#1a1a1a] text-sm tracking-[0] leading-[normal]">
                    انتخاب درگاه پرداخت
                  </p>
                </div>

                <FormField
                  control={form.control}
                  name="paymentGateway"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormControl>
                        <RadioGroup
                          onValueChange={(value) => {
                            field.onChange(value)
                            // Update order preview when payment method changes
                            if (isDigitalOnly) {
                              // For digital items, we only need payment method
                              if (isFormInitialized) {
                                triggerPreviewUpdate()
                              }
                            } else {
                              // For physical items, we need both payment and shipping methods
                              const selectedShippingMethod =
                                form.watch("shippingMethod")
                              if (isFormInitialized && selectedShippingMethod) {
                                triggerPreviewUpdate()
                              }
                            }
                          }}
                          defaultValue={field.value}
                          className="flex flex-col gap-[7px] w-full"
                        >
                          {paymentMethods?.map((method) => {
                            const isSelected =
                              selectedPaymentMethod === method.value
                            return (
                              <label
                                key={method.value}
                                className={`flex flex-row-reverse h-[80px] items-center justify-between px-5 py-3 gap-6 w-full cursor-pointer ${isSelected ? "bg-[#f3f3f3]" : "bg-white"
                                  } transition-colors`}
                              >
                                <RadioGroupItem
                                  value={method.value}
                                  className="sr-only"
                                />
                                <div className="flex items-center gap-6">
                                  <p>{method.label}</p>
                                  {method.logo ? (
                                    <Image
                                      src={method.logo}
                                      width={50}
                                      height={50}
                                      alt={method.label}
                                      onError={(e) => {
                                        // Fallback to default icon if image fails to load
                                        const target =
                                          e.target as HTMLImageElement
                                        target.style.display = "none"
                                        target.nextElementSibling?.classList.remove(
                                          "hidden"
                                        )
                                      }}
                                    />
                                  ) : null}
                                  {/* Fallback icon when logo is null or fails to load */}
                                  <div
                                    className={cn(
                                      "w-[50px] h-[50px] bg-gray-100 rounded-lg flex items-center justify-center",
                                      method.logo ? "hidden" : ""
                                    )}
                                  >
                                    <div className="w-6 h-6 bg-gray-400 rounded"></div>
                                  </div>
                                </div>

                                <div
                                  className={cn(
                                    "size-6 rounded-full  flex items-center justify-center",
                                    isSelected
                                      ? "bg-neutral-800"
                                      : "bg-neutral-200"
                                  )}
                                >
                                  {isSelected && (
                                    <Check className="size-4 text-white" />
                                  )}
                                </div>
                              </label>
                            )
                          })}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </section>

              {/* Discount Code Section */}
              <section className="flex flex-col items-start gap-5 w-full">
                <div className="flex items-center px-0 py-1 border-b border-[#cccccc] w-full">
                  <p className="font-medium text-[#1a1a1a] text-sm tracking-[0] leading-[normal]">
                    کد تخفیف
                  </p>
                </div>

                <div className="flex gap-3 w-full">
                  <FormField
                    control={form.control}
                    name="discountCode"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input
                            value={discountInputValue}
                            placeholder="کد تخفیف خود را وارد کنید"
                            className="text-right"
                            onChange={(e) => {
                              setDiscountInputValue(e.target.value)
                              // Clear errors when user starts typing
                              if (form.formState.errors.discountCode) {
                                form.clearErrors("discountCode")
                              }
                            }}
                            disabled={isApplyingDiscount}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="button"
                    className="px-12"
                    variant={appliedDiscountCode ? "destructive" : "outline"}
                    disabled={
                      isApplyingDiscount ||
                      isOrderPreviewLoading ||
                      (!discountInputValue.trim() && !appliedDiscountCode) ||
                      (!isDigitalOnly && !form.watch("shippingMethod")) ||
                      !form.watch("paymentGateway")
                    }
                    onClick={
                      appliedDiscountCode
                        ? handleRemoveDiscount
                        : handleApplyDiscount
                    }
                  >
                    {isApplyingDiscount
                      ? "در حال اعمال..."
                      : appliedDiscountCode
                        ? "حذف تخفیف"
                        : "اعمال"}
                  </Button>
                </div>
              </section>

              <section className="flex flex-col items-start gap-5 w-full">
                <div className="flex items-center px-0 py-1 border-b border-[#cccccc] w-full">
                  <p className="font-medium text-[#1a1a1a] text-sm tracking-[0] leading-[normal]">
                    جمع مبلغ خرید شما
                  </p>
                </div>

                <div className="flex flex-col items-end gap-5 w-full pl-1 pr-0 py-2">
                  <div className="flex flex-col items-start gap-4 w-full">
                    {/* Show message when required methods are not selected */}
                    {!selectedPaymentMethod ||
                      (!isDigitalOnly && !selectedShippingMethod) ? (
                      <div className="flex items-center justify-center w-full py-4">
                        <p className="text-sm text-gray-500">
                          {!selectedPaymentMethod
                            ? "لطفاً ابتدا درگاه پرداخت را انتخاب کنید"
                            : "لطفاً ابتدا شیوه ارسال را انتخاب کنید"}
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="flex flex-col items-start gap-2 w-full">
                          {shouldShowPreviewLoading ? (
                            // Loading skeleton for summary items
                            <>
                              {[1, 2, 3].map((index) => (
                                <div
                                  key={index}
                                  className="flex items-center justify-between px-0 py-1 w-full"
                                >
                                  <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
                                  <div className="inline-flex items-center gap-1">
                                    <div className="h-4 bg-gray-200 rounded animate-pulse w-16"></div>
                                    <div className="h-4 bg-gray-200 rounded animate-pulse w-12"></div>
                                  </div>
                                </div>
                              ))}
                            </>
                          ) : (
                            summaryItems.map((item, index) => (
                              <div
                                key={index}
                                className={`flex items-center justify-between px-0 py-1 w-full ${item.highlighted
                                  ? "bg-neutral-50 rounded-lg"
                                  : ""
                                  }`}
                              >
                                <span className="text-[#1a1a1a]  tracking-[0] leading-[normal]">
                                  {item.label}
                                </span>
                                <div className="inline-flex items-center gap-1">
                                  <span className="font-semibold text-[#1a1a1a] text-sm text-right tracking-[0] leading-[normal]">
                                    {formatNumber(Number(item.amount))}
                                  </span>
                                  <span className="font-normal text-[#1a1a1a] text-sm tracking-[0] leading-[normal]">
                                    {item.currency}
                                  </span>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between px-0 py-3 w-full">
                          <span className="font-bold text-[#1a1a1a] text-sm tracking-[0] leading-[normal]">
                            جمع مبلغ پرداختی
                          </span>
                          <div className="inline-flex items-center gap-1">
                            {shouldShowPreviewLoading ? (
                              <div className="inline-flex items-center gap-1">
                                <div className="h-6 bg-gray-200 rounded animate-pulse w-20"></div>
                                <div className="h-4 bg-gray-200 rounded animate-pulse w-12"></div>
                              </div>
                            ) : (
                              <>
                                <span className="font-bold text-[#1a1a1a] text-lg text-right tracking-[0] leading-[normal]">
                                  {formatNumber(formValues.finalAmount)}
                                </span>
                                <span className="font-normal text-[#1a1a1a] text-sm tracking-[0] leading-[normal]">
                                  تومان
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </section>

              {onSubmit && (
                <section className="flex justify-center w-full">
                  <Button
                    type="submit"
                    className="w-80 rounded-xl"
                    size={"lg"}
                    disabled={isPending}
                    onClick={onSubmit}
                  >
                    {isPending ? "در حال پردازش..." : "پرداخت"}
                  </Button>
                </section>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
