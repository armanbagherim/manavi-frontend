"use client"

import React, { createContext, useContext, ReactNode } from "react"
import { useForm, UseFormReturn, type Resolver, type FieldErrors } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toPersianDigits } from "@/components/ui/input"
import { BasketResponse } from "@/types/basket"
import {
  PaginatedProvinceResponse,
  PaginatedCityResponse,
} from "@/types/location"
import { ShippingMethodsResponse } from "@/types/shipping"
import { PaymentMethodsResponse } from "@/types/payment"
import { OrderPreviewResponse } from "@/types/order"
import { fetchOrderPreview } from "@/lib/api/order"
import { useSession } from "next-auth/react"
import { useState, useCallback, useEffect, useRef } from "react"
import { toast } from "sonner"

// Type for API errors with field-specific errors
interface ApiError extends Error {
  fieldErrors?: Record<string, string[]>
}

// Unified payment form schema
export const paymentFormSchema = z.object({
  // Address Information (optional by default, validated conditionally)
  fullName: z.string().optional(),
  mobile: z
    .string()
    .optional()
    .refine((val) => {
      if (!val || val.trim() === "") return true // Allow empty for digital items
      // Only validate if value is provided
      const regex = /^[۰-۹]{11}$|^\d{11}$/
      if (!regex.test(val)) {
        return false
      }
      // Convert Persian digits to English for validation
      const englishValue = val.replace(/[۰-۹]/g, (d) =>
        String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))
      )
      return /^\d{11}$/.test(englishValue)
    }, "شماره موبایل باید ۱۱ رقم باشد و معتبر باشد"),
  email: z.string().email("ایمیل معتبر نیست").or(z.literal("")).optional(),
  province: z.string().optional(),
  city: z.string().optional(),
  postalCode: z
    .string()
    .optional()
    .refine((val) => {
      if (!val || val.trim() === "") return true // Allow empty for digital items
      // Only validate if value is provided
      const regex = /^[۰-۹]{10}$|^\d{10}$/
      if (!regex.test(val)) {
        return false
      }
      // Convert Persian digits to English for validation
      const englishValue = val.replace(/[۰-۹]/g, (d) =>
        String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))
      )
      return /^\d{10}$/.test(englishValue)
    }, "کد پستی باید ۱۰ رقم باشد و معتبر باشد"),
  address: z.string().optional(),
  description: z.string().optional(),

  // Shipping method (optional for digital items, required for physical items)
  shippingMethod: z.string().optional(),

  // Payment method
  paymentGateway: z.string().min(1, "انتخاب درگاه پرداخت الزامی است"),

  // Discount code
  discountCode: z.string().optional(),

  // Order summary (read-only from API)
  basketTotal: z.number(),
  discount: z.number(),
  shippingCost: z.number(),
  finalAmount: z.number(),
})

// Function to check if basket contains only digital items
export const isDigitalOnlyBasket = (basketData?: BasketResponse): boolean => {
  if (!basketData) return false

  const allItems = [...basketData.products, ...basketData.courses]
  return allItems.every((item) => item.item_type === "digital")
}

// Custom validation function for shipping fields based on basket data
export const validateShippingFields = (
  data: PaymentFormValues,
  basketData?: BasketResponse
): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {}

  // Check if the order contains physical items
  const hasPhysicalItems =
    basketData?.products.some((item) => item.item_type === "physical") ||
    basketData?.courses.some((item) => item.item_type === "physical")

  // Only validate shipping fields if there are physical items
  if (hasPhysicalItems) {
    if (!data.fullName || data.fullName.trim().length === 0) {
      errors.fullName = "نام و نام خانوادگی الزامی است"
    }

    if (!data.mobile || data.mobile.trim().length === 0) {
      errors.mobile = "شماره موبایل الزامی است"
    } else if (!/^[۰-۹]{11}$|^\d{11}$/.test(data.mobile)) {
      errors.mobile = "شماره موبایل باید ۱۱ رقم باشد"
    }

    if (!data.province || data.province.trim().length === 0) {
      errors.province = "انتخاب استان الزامی است"
    }

    if (!data.city || data.city.trim().length === 0) {
      errors.city = "انتخاب شهر الزامی است"
    }

    if (!data.postalCode || data.postalCode.trim().length === 0) {
      errors.postalCode = "کد پستی الزامی است"
    } else if (!/^[۰-۹]{10}$|^\d{10}$/.test(data.postalCode)) {
      errors.postalCode = "کد پستی باید ۱۰ رقم باشد"
    }

    if (!data.address || data.address.trim().length < 10) {
      errors.address = "آدرس باید حداقل ۱۰ کاراکتر باشد"
    }

    // Shipping method is only required for physical items
    if (!data.shippingMethod || data.shippingMethod.trim().length === 0) {
      errors.shippingMethod = "انتخاب شیوه ارسال الزامی است"
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

// Custom validation function for digital payments
export const validateDigitalPaymentFields = (
  data: PaymentFormValues,
  basketData?: BasketResponse
): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {}

  // Check if this is a digital-only basket
  const isDigitalOnly = isDigitalOnlyBasket(basketData)

  if (isDigitalOnly) {
    // For digital items, only validate payment method and discount code
    if (!data.paymentGateway || data.paymentGateway.trim().length === 0) {
      errors.paymentGateway = "انتخاب درگاه پرداخت الزامی است"
    }

    // Discount code validation is now handled manually when apply button is clicked
    // No automatic validation here
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export type PaymentFormValues = z.infer<typeof paymentFormSchema>

interface PaymentFormContextType {
  form: UseFormReturn<PaymentFormValues>
  isLoading: boolean
  isInitialized: boolean
  isDataLoaded: boolean
  basketData?: BasketResponse
  initialProvinceData?: PaginatedProvinceResponse
  initialCityData?: PaginatedCityResponse
  shippingMethods?: ShippingMethodsResponse
  paymentMethods?: PaymentMethodsResponse
  orderPreviewData?: OrderPreviewResponse
  isOrderPreviewLoading: boolean
  isFormInitialized: boolean
  isPreviewReady: boolean
  isDigitalOnly: boolean
  updateOrderPreview: () => Promise<void>
  triggerPreviewUpdate: () => void
  validateShippingMethod: () => boolean
}

const PaymentFormContext = createContext<PaymentFormContextType | undefined>(
  undefined
)

interface PaymentFormProviderProps {
  children: ReactNode
  initialData?: Partial<PaymentFormValues>
  basketData?: BasketResponse
  initialProvinceData?: PaginatedProvinceResponse
  initialCityData?: PaginatedCityResponse
  shippingMethods?: ShippingMethodsResponse
  paymentMethods?: PaymentMethodsResponse
}

export const PaymentFormProvider: React.FC<PaymentFormProviderProps> = ({
  children,
  initialData = {},
  basketData,
  initialProvinceData,
  initialCityData,
  shippingMethods,
  paymentMethods,
}) => {
  const { data: session, status } = useSession()
  const [orderPreviewData, setOrderPreviewData] = useState<
    OrderPreviewResponse | undefined
  >()
  const [isOrderPreviewLoading, setIsOrderPreviewLoading] = useState(false)
  const [isFormInitialized, setIsFormInitialized] = useState(false)
  const [isPreviewReady, setIsPreviewReady] = useState(false)

  // Refs to track if we should make the initial preview call
  const hasInitialized = useRef(false)
  const isInitialPreviewCall = useRef(true)

  const form = useForm<PaymentFormValues>({
    resolver: (async (data, context, options) => {
      const baseResolver = zodResolver(paymentFormSchema) as Resolver<PaymentFormValues>
      // First run the Zod schema validation
      const zodResult = await baseResolver(data, context, options)

      // Check if this is a digital-only basket
      const isDigitalOnly = isDigitalOnlyBasket(basketData)
      const hasPhysicalItems = !isDigitalOnly

      // For digital orders, clear any address and shipping-related errors
      if (isDigitalOnly) {
        const errors = { ...zodResult.errors } as FieldErrors<PaymentFormValues>
        // Remove address-related errors for digital orders
        delete errors.fullName
        delete errors.mobile
        delete errors.email
        delete errors.province
        delete errors.city
        delete errors.postalCode
        delete errors.address
        delete errors.shippingMethod

        const hasErrors = Object.keys(errors as object).length > 0
        if (hasErrors) {
          // On error, ResolverError requires values to be an empty object
          return {
            values: {},
            errors,
          }
        }

        // Success
        return {
          values: zodResult.values as PaymentFormValues,
          errors: {} as FieldErrors<PaymentFormValues>,
        }
      }

      // For physical items, run additional validation
      if (hasPhysicalItems) {
        const shippingValidation = validateShippingFields(data, basketData)
        // Merge any existing Zod errors
        let mergedErrors: FieldErrors<PaymentFormValues> = {
          ...(zodResult.errors as FieldErrors<PaymentFormValues>),
        }

        // Add manual shipping validation errors if any
        if (!shippingValidation.isValid) {
          Object.entries(shippingValidation.errors).forEach(([field, message]) => {
            const key = field as keyof PaymentFormValues
            mergedErrors[key] = {
              type: "manual",
              message,
            } as any
          })
        }

        // If any errors remain, return error shape
        if (Object.keys(mergedErrors as object).length > 0) {
          return {
            values: {},
            errors: mergedErrors,
          }
        }
      }

      // No additional errors -> return success shape
      return {
        values: zodResult.values as PaymentFormValues,
        errors: {} as FieldErrors<PaymentFormValues>,
      }
    }) as Resolver<PaymentFormValues>,
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      province: "",
      city: "",
      postalCode: "",
      address: "",
      description: "",
      shippingMethod: "",
      paymentGateway: "",
      discountCode: "",
      basketTotal: 0,
      discount: 0,
      shippingCost: 0,
      finalAmount: 0,
      ...initialData,
    },
    mode: "onChange",
  })

  // Custom validation for shipping method based on basket type
  const validateShippingMethod = useCallback(() => {
    const formValues = form.getValues()
    const isDigitalOnly = isDigitalOnlyBasket(basketData)

    // Only validate shipping method for physical items
    if (
      !isDigitalOnly &&
      (!formValues.shippingMethod || formValues.shippingMethod.trim() === "")
    ) {
      form.setError("shippingMethod", {
        type: "manual",
        message: "انتخاب شیوه ارسال الزامی است",
      })
      return false
    }

    // Clear error if shipping method is provided or if it's digital only
    if (form.getFieldState("shippingMethod").error) {
      form.clearErrors("shippingMethod")
    }

    return true
  }, [form, basketData])

  // Function to check if we can make a preview call
  const canMakePreviewCall = useCallback(() => {
    const formValues = form.getValues()
    const isDigitalOnly = isDigitalOnlyBasket(basketData)

    // For digital items, we only need payment method
    if (isDigitalOnly) {
      return (
        session?.accessToken &&
        formValues.paymentGateway &&
        basketData &&
        paymentMethods?.length &&
        isFormInitialized
      )
    }

    // For physical items, we need both payment and shipping methods
    const hasValidShippingMethod = validateShippingMethod()
    return (
      session?.accessToken &&
      formValues.paymentGateway &&
      hasValidShippingMethod &&
      basketData &&
      shippingMethods?.length &&
      paymentMethods?.length &&
      isFormInitialized
    )
  }, [
    session?.accessToken,
    basketData,
    shippingMethods,
    paymentMethods,
    isFormInitialized,
    form,
    validateShippingMethod,
  ])

  // Function to update order preview
  const updateOrderPreview = useCallback(async () => {
    // Don't make API call if we don't have all required data
    if (!canMakePreviewCall()) {
      return
    }

    try {
      setIsOrderPreviewLoading(true)
      const formValues = form.getValues()
      const isDigitalOnly = isDigitalOnlyBasket(basketData)

      const request = {
        payment_method: formValues.paymentGateway,
        discount_code: formValues.discountCode || undefined,
        // For digital items, use default shipping method (1), for physical items use selected method
        shipping: isDigitalOnly
          ? 1
          : parseInt(formValues.shippingMethod || "1"),
      }

      const response = await fetchOrderPreview(request, session?.accessToken)
      setOrderPreviewData(response)
      setIsPreviewReady(true)

      // Clear any field errors on successful preview update
      form.clearErrors()

      // Update form values with the new data
      if (response.price_breakdown) {
        form.setValue("basketTotal", response.price_breakdown.subtotal)
        form.setValue("discount", response.price_breakdown.discount_amount)
        form.setValue("shippingCost", response.price_breakdown.shipping_cost)
        form.setValue("finalAmount", response.price_breakdown.total_price)
      }
    } catch (error) {
      console.error("Error updating order preview:", error)

      // Handle field-specific errors
      if (error instanceof Error && (error as ApiError).fieldErrors) {
        const fieldErrors = (error as ApiError).fieldErrors!

        // Set field-specific errors on the form
        Object.keys(fieldErrors).forEach((fieldName) => {
          const errorMessages = fieldErrors[fieldName]
          if (errorMessages && errorMessages.length > 0) {
            // Map API field names to form field names
            const formFieldName =
              fieldName === "discount_code" ? "discountCode" : fieldName
            form.setError(formFieldName as keyof PaymentFormValues, {
              type: "server",
              message: errorMessages[0], // Use the first error message
            })
          }
        })

        // Show the first error message as toast (with safety check)
        const fieldNames = Object.keys(fieldErrors)
        if (fieldNames.length > 0) {
          const firstField = fieldNames[0]
          const firstFieldErrors = fieldErrors[firstField]
          if (firstFieldErrors && firstFieldErrors.length > 0) {
            toast.error(firstFieldErrors[0])
          }
        }
      } else {
        // Handle general errors
        toast.error(
          error instanceof Error
            ? error.message
            : "خطا در بروزرسانی اطلاعات سفارش"
        )
      }
    } finally {
      setIsOrderPreviewLoading(false)
    }
  }, [session?.accessToken, form, canMakePreviewCall])

  // Function to trigger preview update (called from UI components)
  const triggerPreviewUpdate = useCallback(() => {
    if (canMakePreviewCall()) {
      updateOrderPreview()
    }
  }, [canMakePreviewCall, updateOrderPreview])

  // Initialize form with basket data only once
  useEffect(() => {
    if (basketData && !isFormInitialized) {
      // Set initial values from basket data (only for basket total and final amount)
      form.setValue("basketTotal", basketData.total_price)
      form.setValue("discount", 0) // Will be updated from API
      form.setValue("shippingCost", 0) // Will be updated from API
      form.setValue("finalAmount", basketData.total_price)
      setIsFormInitialized(true)
    }
  }, [basketData, form, isFormInitialized])

  // Auto-select first payment method if available
  useEffect(() => {
    if (
      paymentMethods?.length &&
      !form.getValues("paymentGateway") &&
      isFormInitialized
    ) {
      const firstPaymentMethod = paymentMethods[0]
      form.setValue("paymentGateway", firstPaymentMethod.value)
    }
  }, [paymentMethods, form, isFormInitialized])

  // Auto-select first shipping method if available (only for physical items)
  useEffect(() => {
    const isDigitalOnly = isDigitalOnlyBasket(basketData)

    // Only auto-select shipping method for physical items
    if (
      !isDigitalOnly &&
      shippingMethods?.length &&
      !form.getValues("shippingMethod") &&
      isFormInitialized
    ) {
      const firstShippingMethod = shippingMethods[0]
      form.setValue("shippingMethod", firstShippingMethod.id.toString())
      form.setValue("shippingCost", firstShippingMethod.price)
    }

    // Clear shipping method for digital items
    if (isDigitalOnly && form.getValues("shippingMethod")) {
      form.setValue("shippingMethod", "")
      form.setValue("shippingCost", 0)
    }

    // Validate shipping method when basket data changes
    validateShippingMethod()
  }, [
    shippingMethods,
    form,
    isFormInitialized,
    basketData,
    validateShippingMethod,
  ])

  // Watch for shipping method changes and validate
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "shippingMethod") {
        validateShippingMethod()
      }
    })
    return () => subscription.unsubscribe()
  }, [form, validateShippingMethod])

  // Clear address-related errors for digital orders
  useEffect(() => {
    const isDigitalOnly = isDigitalOnlyBasket(basketData)
    if (isDigitalOnly) {
      // Clear any address-related errors for digital orders
      form.clearErrors([
        "fullName",
        "mobile",
        "email",
        "province",
        "city",
        "postalCode",
        "address",
        "shippingMethod",
      ])

      // Also clear the form values for address fields in digital orders
      form.setValue("province", "")
      form.setValue("city", "")
      form.setValue("address", "")
      form.setValue("postalCode", "")
      form.setValue("shippingMethod", "")
    }
  }, [basketData, form])

  // Make initial preview call only once when everything is ready
  useEffect(() => {
    if (
      isInitialPreviewCall.current &&
      canMakePreviewCall() &&
      status === "authenticated" &&
      !hasInitialized.current
    ) {
      hasInitialized.current = true
      isInitialPreviewCall.current = false
      updateOrderPreview()
    }
  }, [canMakePreviewCall, status, updateOrderPreview])

  // Check if we have meaningful initial data (not just empty strings)
  const hasInitialData =
    Object.keys(initialData).length > 0 &&
    (!!initialData.fullName ||
      !!initialData.mobile ||
      !!initialData.email ||
      !!initialData.province ||
      !!initialData.city ||
      !!initialData.address)

  const isLoading = false // No loading state needed since data is pre-fetched
  const isInitialized = true // Form is always initialized
  const isDataLoaded = hasInitialData
  const isDigitalOnly = isDigitalOnlyBasket(basketData)

  return (
    <PaymentFormContext.Provider
      value={{
        form,
        isLoading,
        isInitialized,
        isDataLoaded,
        basketData,
        initialProvinceData,
        initialCityData,
        shippingMethods,
        paymentMethods,
        orderPreviewData,
        isOrderPreviewLoading,
        isFormInitialized,
        isPreviewReady,
        isDigitalOnly,
        updateOrderPreview,
        triggerPreviewUpdate,
        validateShippingMethod,
      }}
    >
      {children}
    </PaymentFormContext.Provider>
  )
}

export const usePaymentForm = () => {
  const context = useContext(PaymentFormContext)
  if (!context) {
    throw new Error("usePaymentForm must be used within a PaymentFormProvider")
  }
  return context
}
