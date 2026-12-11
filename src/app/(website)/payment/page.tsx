import { auth } from "@/auth"
import { PaymentFormProvider } from "./_components/payment-form-context"
import { PaymentFormWrapper } from "./_components/payment-form-wrapper"
import { getBasketData } from "../basket/data/basket"
import { getProfileData, ProfileData } from "../actions"
import {
  getInitialProvinceData,
  getInitialCityData,
  getShippingMethods,
  getPaymentMethods,
} from "./actions"
import { redirect } from "next/navigation"
import { toPersianDigits } from "@/components/ui/input"
import { BasketResponse } from "@/types/basket"
import {
  PaginatedProvinceResponse,
  PaginatedCityResponse,
} from "@/types/location"
import { ShippingMethodsResponse } from "@/types/shipping"
import { PaymentMethodsResponse } from "@/types/payment"

export default async function PaymentPage() {
  const session = await auth()

  if (!session) {
    redirect("/login?callbackUrl=/payment")
  }

  let profileData: ProfileData | undefined
  let basketData: BasketResponse | undefined
  let initialProvinceData: PaginatedProvinceResponse | undefined
  let initialCityData: PaginatedCityResponse | undefined
  let shippingMethods: ShippingMethodsResponse | undefined
  let paymentMethods: PaymentMethodsResponse | undefined
  let error: string | null = null

  try {
    const [
      profileDataResult,
      basketDataResult,
      initialProvinceDataResult,
      shippingMethodsResult,
      paymentMethodsResult,
    ] = await Promise.all([
      getProfileData(),
      getBasketData(session.accessToken as string),
      getInitialProvinceData(),
      getShippingMethods(),
      getPaymentMethods(),
    ])

    profileData = profileDataResult
    basketData = basketDataResult
    initialProvinceData = initialProvinceDataResult || undefined
    shippingMethods = shippingMethodsResult || undefined
    paymentMethods = paymentMethodsResult || undefined

    // Fetch initial city data if province is available from profile
    if (profileData?.province?.id) {
      const initialCityDataResult = await getInitialCityData(
        profileData.province.id
      )
      initialCityData = initialCityDataResult || undefined
    }
  } catch (err) {
    console.error("Error loading payment data:", err)
    error = err instanceof Error ? err.message : "خطا در بارگذاری اطلاعات"
  }

  if (error) {
    return (
      <div className="container min-h-screen -mt-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <p className="text-gray-600">لطفاً دوباره تلاش کنید</p>
        </div>
      </div>
    )
  }

  // Check if there are physical items in the basket
  const hasPhysicalItems = basketData
    ? [...basketData.courses, ...basketData.products].some(
      (item) => item.item_type === "physical"
    )
    : false

  // Transform profile data to match payment form structure
  const initialFormData = {
    fullName: profileData?.full_name || "",
    mobile: toPersianDigits("0" + profileData?.phone_number || "") || "",
    email: profileData?.email || "",
    province: profileData?.province?.id?.toString() || "",
    city: profileData?.city?.id?.toString() || "",
    postalCode: profileData?.postal_code || "",
    address: profileData?.address_text || "",
    description: "",
    shippingMethod: hasPhysicalItems
      ? shippingMethods?.[0]?.id?.toString() || ""
      : "",
    paymentGateway: paymentMethods?.[0]?.value || "",
    discountCode: "",
    // Don't set basket values here - they will be set by the context
    basketTotal: 0,
    discount: 0,
    shippingCost: 0,
    finalAmount: 0,
  }

  return (
    <PaymentFormProvider
      basketData={basketData}
      initialData={initialFormData}
      initialProvinceData={initialProvinceData}
      initialCityData={initialCityData}
      shippingMethods={shippingMethods}
      paymentMethods={paymentMethods}
    >
      <PaymentFormWrapper />
    </PaymentFormProvider>
  )
}
