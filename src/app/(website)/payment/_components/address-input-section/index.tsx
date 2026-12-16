"use client"

import React, { JSX, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { usePaymentForm } from "../payment-form-context"
import { ProvinceSelectDialog } from "@/components/shared/province-select-dialog"
import { CitySelectDialog } from "@/components/shared/city-select-dialog"
import { useProvinces } from "@/hooks/use-provinces"
import { useCities } from "@/hooks/use-cities"
import { cn, formatNumber } from "@/lib/utils"
import ArrowDownIcon from "@/icons/arrow-down-icon"

export const AddressInputSection = (): JSX.Element | null => {
  const {
    form,
    basketData,
    initialProvinceData,
    initialCityData,
    shippingMethods,
    triggerPreviewUpdate,
    isFormInitialized,
  } = usePaymentForm()

  // Get the selected province ID for city selection
  const selectedProvinceId = form.watch("province")
  const provinceIdNumber = selectedProvinceId
    ? parseInt(selectedProvinceId)
    : null

  // Get the selected shipping method
  const selectedShippingMethod = form.watch("shippingMethod")

  // Use hooks to get full data for displaying titles
  const { items: allProvinces, isLoading: provincesLoading } =
    useProvinces(initialProvinceData)

  // Track if province has changed to force fresh city data
  const [currentProvinceForCities, setCurrentProvinceForCities] =
    React.useState<number | null>(null)

  // Only pass initial city data if it matches the current province
  const shouldUseInitialCityData =
    initialCityData &&
    initialProvinceData?.results?.some(
      (p) => p.id.toString() === selectedProvinceId
    )

  const {
    items: allCities,
    isLoading: citiesLoading,
    refetch,
  } = useCities(
    provinceIdNumber,
    // Only use initial data if province hasn't changed and it matches current province
    currentProvinceForCities === provinceIdNumber && shouldUseInitialCityData
      ? initialCityData
      : undefined
  )

  // Update current province for cities and force refetch when province changes
  useEffect(() => {
    if (provinceIdNumber && currentProvinceForCities !== provinceIdNumber) {
      setCurrentProvinceForCities(provinceIdNumber)
      // Force refetch to get fresh city data for new province
      refetch()
    }
  }, [provinceIdNumber, currentProvinceForCities, refetch])

  // Helper functions to get selected province and city titles
  const getSelectedProvinceTitle = (provinceId: string) => {
    if (!provinceId) return ""

    // First check initial data (profile data)
    if (initialProvinceData?.results) {
      const initialProvince = initialProvinceData.results.find(
        (p) => p.id.toString() === provinceId
      )
      if (initialProvince) return initialProvince.title
    }

    // Then check loaded provinces
    const province = allProvinces.find((p) => p.id.toString() === provinceId)
    if (province) return province.title

    // If not found and loading, show loading state
    if (provincesLoading) {
      return "در حال بارگذاری..."
    }

    // If not found, return empty string to show placeholder
    return ""
  }

  const getSelectedCityTitle = (cityId: string) => {
    if (!cityId) return ""

    // First check initial data (profile data) if it matches current province and hasn't changed
    if (
      currentProvinceForCities === provinceIdNumber &&
      shouldUseInitialCityData &&
      initialCityData?.results
    ) {
      const initialCity = initialCityData.results.find(
        (c) => c.id.toString() === cityId
      )
      if (initialCity) return initialCity.title
    }

    // Then check loaded cities
    const city = allCities.find((c) => c.id.toString() === cityId)
    if (city) return city.title

    // If we have a city ID but can't find it, show loading
    if (
      cityId &&
      (citiesLoading || currentProvinceForCities !== provinceIdNumber)
    ) {
      return "در حال بارگذاری..."
    }

    // If not found, return empty string to show placeholder
    return ""
  }

  // Auto-select first province if no province is selected and we have initial data
  useEffect(() => {
    const currentProvince = form.watch("province")
    if (
      !currentProvince &&
      initialProvinceData?.results?.length &&
      initialProvinceData.results.length > 0
    ) {
      const firstProvince = initialProvinceData.results[0]
      form.setValue("province", firstProvince.id.toString())
    }
  }, [initialProvinceData, form])

  // Auto-select city if no city is selected and we have initial city data
  useEffect(() => {
    const selectedCityId = form.watch("city")

    // Auto-select city if no city is currently selected and we have initial city data
    if (
      !selectedCityId &&
      initialCityData?.results?.length &&
      initialCityData.results.length > 0
    ) {
      const firstCity = initialCityData.results[0]
      form.setValue("city", firstCity.id.toString())
    }
  }, [initialCityData, form])

  // Ensure profile data is properly displayed by triggering data fetching
  useEffect(() => {
    const currentProvince = form.watch("province")
    const currentCity = form.watch("city")

    // If we have profile data but it's not in the initial data,
    // the hooks will automatically fetch more data to find it
    if (
      currentProvince &&
      !allProvinces.find((p) => p.id.toString() === currentProvince)
    ) {
      // The province is not in the current data, the hook will fetch more
    }

    if (
      currentCity &&
      provinceIdNumber &&
      !allCities.find((c) => c.id.toString() === currentCity)
    ) {
      // The city is not in the current data, the hook will fetch more
    }
  }, [form, allProvinces, allCities, provinceIdNumber])

  // Track previous province to detect changes
  const [previousProvince, setPreviousProvince] = React.useState<string | null>(
    null
  )
  const [hasUserInteracted, setHasUserInteracted] = React.useState(false)

  // Ensure city is properly initialized when province changes
  useEffect(() => {
    const currentCityValue = form.watch("city")
    const currentProvinceValue = form.watch("province")

    // Only clear city if user has interacted and province actually changed
    if (
      hasUserInteracted &&
      currentProvinceValue &&
      previousProvince &&
      currentProvinceValue !== previousProvince
    ) {
      form.setValue("city", "")
    }

    // Update previous province
    setPreviousProvince(currentProvinceValue || null)
  }, [form, previousProvince, hasUserInteracted])

  // Additional validation: if we have a city value, ensure it belongs to the current province
  useEffect(() => {
    const currentCityValue = form.watch("city")
    const currentProvinceValue = form.watch("province")

    // Only validate if user has interacted and we have all required data
    if (
      hasUserInteracted &&
      currentProvinceValue &&
      currentCityValue &&
      provinceIdNumber &&
      !citiesLoading
    ) {
      const cityBelongsToProvince = allCities.some(
        (city) => city.id.toString() === currentCityValue
      )

      // If the city doesn't belong to the new province, clear the city selection
      // This allows the user to keep their previous city if it exists in the new province
      if (!cityBelongsToProvince) {
        form.setValue("city", "")
      }
    }
  }, [form, provinceIdNumber, allCities, citiesLoading, hasUserInteracted])

  // Call order preview when shipping method changes (but only after form is initialized and both shipping and payment methods are selected)
  useEffect(() => {
    const selectedShippingMethod = form.watch("shippingMethod")
    const selectedPaymentMethod = form.watch("paymentGateway")
    if (
      selectedShippingMethod &&
      selectedPaymentMethod &&
      shippingMethods?.length &&
      isFormInitialized
    ) {
      triggerPreviewUpdate()
    }
  }, [form, shippingMethods, triggerPreviewUpdate, isFormInitialized])

  // Check if there are any physical items in the basket
  const hasPhysicalItems = React.useMemo(() => {
    if (!basketData) return false

    const allItems = [...basketData.courses, ...basketData.products]
    return allItems.some((item) => item.item_type === "physical")
  }, [basketData])

  if (!hasPhysicalItems) return null

  return (
    <Card className="w-full rounded-2xl border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
      <CardContent className="p-0">
        <div className="flex items-center justify-center pl-0 pr-2 py-1 w-full">
          <div className="flex flex-col items-end gap-5 pl-1 pr-0 py-2 flex-1 w-full">
            <header className="flex items-center w-full">
              <div className="inline-flex items-center justify-center gap-2.5 p-2 rounded-2xl">
                <Image
                  className="w-6 h-6"
                  alt="Vuesax linear truck"
                  src="https://c.animaapp.com/meh1vmtprqwijh/img/vuesax-linear-truck-fast.svg"
                  width={24}
                  height={24}
                />
              </div>
              <div className="font-semibold text-[#1a1a1a] tracking-[0]">
                اطلاعات ارسال
              </div>
            </header>

            <div className="flex flex-col items-start gap-7 w-full">
              {/* Recipient Information Section - Only show if there are physical items */}

              <section className="flex flex-col items-start gap-5 w-full">
                <div className="flex items-center px-0 py-1 border-b border-[#cccccc] w-full">
                  <p className="font-medium text-[#1a1a1a] text-sm tracking-[0] leading-[normal]">
                    مشخصات شخص دریافت کننده
                  </p>
                </div>

                <div className="flex flex-col items-start gap-4 w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 w-full">
                    {/* Full Name Field */}
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start gap-1 w-full">
                          <FormLabel className="flex items-center gap-1 px-2 py-0 w-full">
                            <div className="font-normal text-sm tracking-[0] leading-[normal]">
                              <span className="text-[#4a4a4a]">
                                نام و نام خانوادگی{" "}
                              </span>
                              <span className="text-[#ef4d2f]">*</span>
                            </div>
                          </FormLabel>
                          <FormControl>
                            <Input {...field} value={field.value || ""} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Mobile Field */}
                    <FormField
                      control={form.control}
                      name="mobile"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start gap-1 w-full">
                          <FormLabel className="flex items-center gap-1 px-2 py-0 w-full">
                            <div className="font-normal text-sm tracking-[0] leading-[normal]">
                              <span className="text-[#4a4a4a]">
                                شماره موبایل{" "}
                              </span>
                              <span className="text-[#ef4d2f]">*</span>
                            </div>
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              value={field.value || ""}
                              type="tel"
                              placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                              maxLength={11}
                              className="text-right"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Email Field */}
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start gap-1 w-full md:col-span-2 xl:col-span-1">
                          <FormLabel className="flex items-center gap-1 px-2 py-0 w-full">
                            <div className="font-normal text-sm tracking-[0] leading-[normal]">
                              <span className="text-[#4a4a4a]">ایمیل</span>
                            </div>
                          </FormLabel>
                          <FormControl>
                            <Input {...field} value={field.value || ""} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </section>

              {/* Location Information Section */}
              <section className="flex flex-col items-start gap-5 w-full">
                <div className="flex items-center px-0 py-1 border-b border-[#cccccc] w-full">
                  <p className="font-medium text-[#1a1a1a] text-sm tracking-[0] leading-[normal]">
                    مشخصات محل دریافت
                  </p>
                </div>

                <div className="flex flex-col items-start gap-4 w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 w-full">
                    {/* Province Field */}
                    <FormField
                      control={form.control}
                      name="province"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start gap-1 w-full">
                          <FormLabel className="flex items-center gap-1 px-2 py-0 w-full">
                            <div className="font-normal text-sm tracking-[0] leading-[normal]">
                              <span className="text-[#4a4a4a]">استان </span>
                              <span className="text-[#ef4d2f]">*</span>
                            </div>
                          </FormLabel>
                          <FormControl>
                            <ProvinceSelectDialog
                              value={field.value}
                              onValueChange={(province) => {
                                field.onChange(province.id.toString())
                                setHasUserInteracted(true)
                              }}
                              initialData={initialProvinceData}
                              trigger={
                                <div className="border-input data-[placeholder]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-full items-center justify-between gap-2 rounded-lg border-2 bg-transparent px-3 py-2 text-sm whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:ring-[1px] disabled:cursor-not-allowed disabled:opacity-50 h-12 cursor-pointer">
                                  <ArrowDownIcon className="order-last pointer-events-none shrink-0" />

                                  <span className="line-clamp-1 flex items-center gap-2">
                                    {field.value ? (
                                      <span className="text-foreground">
                                        {getSelectedProvinceTitle(field.value)}
                                      </span>
                                    ) : (
                                      <span className="text-muted-foreground">
                                        انتخاب استان
                                      </span>
                                    )}
                                  </span>
                                </div>
                              }
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* City Field */}
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start gap-1 w-full">
                          <FormLabel className="flex items-center gap-1 px-2 py-0 w-full">
                            <div className="font-normal text-sm tracking-[0] leading-[normal]">
                              <span className="text-[#4a4a4a]">شهر </span>
                              <span className="text-[#ef4d2f]">*</span>
                            </div>
                          </FormLabel>
                          <FormControl>
                            <CitySelectDialog
                              value={field.value}
                              onValueChange={(city) => {
                                field.onChange(city.id.toString())
                                setHasUserInteracted(true)
                              }}
                              provinceId={provinceIdNumber}
                              initialData={initialCityData}
                              trigger={
                                <div
                                  className={cn(
                                    "border-input data-[placeholder]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-full items-center justify-between gap-2 rounded-lg border-2 bg-transparent px-3 py-2 text-sm whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:ring-[1px] disabled:cursor-not-allowed disabled:opacity-50 h-12 cursor-pointer",
                                    !provinceIdNumber &&
                                    "opacity-50 cursor-not-allowed"
                                  )}
                                >
                                  <ArrowDownIcon className="order-last pointer-events-none shrink-0" />

                                  <span className="line-clamp-1 flex items-center gap-2">
                                    {field.value && provinceIdNumber ? (
                                      <span className="text-foreground">
                                        {getSelectedCityTitle(field.value)}
                                      </span>
                                    ) : (
                                      <span className="text-muted-foreground">
                                        {provinceIdNumber
                                          ? "انتخاب شهر"
                                          : "ابتدا استان را انتخاب کنید"}
                                      </span>
                                    )}
                                  </span>
                                </div>
                              }
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Postal Code Field */}
                    <FormField
                      control={form.control}
                      name="postalCode"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start gap-1 w-full md:col-span-2 xl:col-span-1">
                          <FormLabel className="flex items-center gap-1 px-2 py-0 w-full">
                            <div className="font-normal text-sm tracking-[0] leading-[normal]">
                              <span className="text-[#4a4a4a]">کد پستی </span>
                              <span className="text-[#ef4d2f]">*</span>
                            </div>
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              value={field.value || ""}
                              type="text"
                              placeholder="۱۲۳۴۵۶۷۸۹۰"
                              maxLength={10}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Address Field */}
                <div className="flex items-start gap-4 w-full">
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem className="flex flex-col items-start gap-1 flex-1">
                        <FormLabel className="flex items-center gap-1 px-2 py-0 w-full">
                          <div className="w-full sm:w-[360px] font-normal text-sm tracking-[0] leading-[normal]">
                            <span className="text-[#4a4a4a]">آدرس </span>
                            <span className="text-[#ef4d2f]">*</span>
                          </div>
                        </FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Description Field */}
                <div className="flex items-start gap-4 w-full">
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem className="flex flex-col items-start gap-1 flex-1">
                        <FormLabel className="flex items-center gap-1 px-2 py-0 w-full">
                          <div className="w-full sm:w-[360px] font-normal text-[#4a4a4a] text-sm tracking-[0] leading-[normal]">
                            توضیحات
                          </div>
                        </FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </section>

              {/* Shipping Method Section */}
              <section className="flex flex-col items-start gap-5 w-full">
                <div className="flex items-center px-0 py-1 border-b border-[#cccccc] w-full">
                  <p className="font-medium text-[#1a1a1a] text-xs sm:text-sm tracking-[0] leading-[normal]">
                    شیوه ارسال
                  </p>
                </div>

                <FormField
                  control={form.control}
                  name="shippingMethod"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormControl>
                        <RadioGroup
                          onValueChange={(value) => {
                            field.onChange(value)
                            // Update shipping cost when shipping method changes
                            const selectedMethod = shippingMethods?.find(
                              (method) => method.id.toString() === value
                            )
                            if (selectedMethod) {
                              form.setValue(
                                "shippingCost",
                                selectedMethod.price
                              )
                            }
                            // Update order preview when shipping method changes (only after form is initialized and both methods are selected)
                            const selectedPaymentMethod =
                              form.watch("paymentGateway")
                            if (isFormInitialized && selectedPaymentMethod) {
                              triggerPreviewUpdate()
                            }
                          }}
                          defaultValue={field.value}
                          className="w-full space-y-3"
                        >
                          {shippingMethods?.map((method) => {
                            const isSelected =
                              selectedShippingMethod === method.id.toString()
                            return (
                              <label
                                key={method.id}
                                htmlFor={`shipping-${method.id}`}
                                className={cn(
                                  "flex gap-2 w-full bg-white rounded-lg overflow-hidden border cursor-pointer hover:bg-gray-50 transition-colors",
                                  isSelected
                                    ? "border-info-300"
                                    : "border-accent"
                                )}
                              >
                                <div className="flex flex-col items-start justify-between px-4 py-3 flex-1 self-stretch">
                                  <div className="flex items-center justify-between w-full">
                                    <div className="inline-flex flex-col items-start gap-1.5">
                                      <div className="inline-flex items-center justify-center gap-1">
                                        <div className="w-[23px] h-4 font-normal text-[#616161] text-[8px] sm:text-[10px] text-left tracking-[0] leading-5 whitespace-nowrap">
                                          تومان
                                        </div>
                                        <div className="font-medium text-[#1a1a1a] text-lg sm:text-xl md:text-[22px] tracking-[0] leading-7 whitespace-nowrap">
                                          {formatNumber(method.price)}
                                        </div>
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                      <div className="flex flex-col items-start gap-1 flex-1">
                                        <div className="flex items-center justify-around gap-2 w-full">
                                          <p className="flex-1 text-end font-medium text-[#303030] leading-7 text-base sm:text-lg tracking-[0]">
                                            {method.title}
                                          </p>
                                        </div>
                                        <div className="flex items-center justify-around gap-2 w-full">
                                          <p className="flex-1 font-extralight tracking-[0] leading-6 text-xs sm:text-sm">
                                            {method.sub_title}
                                          </p>
                                        </div>
                                      </div>

                                      <div className="inline-flex items-center gap-2">
                                        <RadioGroupItem
                                          id={`shipping-${method.id}`}
                                          value={method.id.toString()}
                                          className={cn(
                                            "size-6 border-accent",
                                            isSelected && "border-info-300"
                                          )}
                                        />
                                      </div>
                                    </div>
                                  </div>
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
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
