"use server"

import { safeUserReview } from "@/lib/public-name"

import { revalidatePath, revalidateTag } from "next/cache"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { Province, City } from "@/types/location"
import { FAQDto } from "@/types/faq"
import { UserReview } from "@/types/user-review"
import { BlogPost } from "@/types/blog"
import { MarketplaceProduct } from "@/types/marketplace"
import { Banner } from "@/types/banner"
import type { Course, PaginatedResponse } from "@/types/course"
import type { HomeSlider } from "@/types/slider"
import { CommentDto } from '@/types/comment'

export const revalidatePathClient = async (path: string) => {
  revalidatePath(path)
}
export const revalidateTagClient = async (tag: string) => {
  revalidateTag(tag)
}

export interface ProfileData {
  id: number
  full_name: string | null
  email: string | null
  phone_number: string
  city: City | null
  province: Province | null
  address_text: string
  postal_code: string
  unseen_messages_count: number
}

interface AchievementDto {
  title: string
  description: string
  video: string
}

export interface LandingPageStatisticDto {
  title: string
  value: string
}

export type HomepageSectionKey =
  | "daily_conversations"
  | "practical_courses"
  | "foundational_offline"
  | "events_courses"

export interface HomepageSectionDto {
  key: HomepageSectionKey
  title: string
  order: number
  courses: Course[]
}

export interface HomepageSectionsDto {
  version: number
  sections: HomepageSectionDto[]
}

export async function getHomepageSections(): Promise<HomepageSectionsDto> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_V1}/pages/homepage-sections/`,
    { cache: "no-store" },
  )
  if (!response.ok) throw new Error(`Homepage sections unavailable: ${response.status}`)
  return response.json() as Promise<HomepageSectionsDto>
}

interface LandingPageDto {
  hero_image: string | null
  hero_image_mobile: string
  banner: string
  banner_mobile: string
  hero_heading: string
  hero_subtitle: string
  hero_description: string
  hero_primary_label: string
  hero_primary_url: string
  hero_secondary_label: string
  hero_secondary_url: string
  hero_is_visible: boolean
  hero_audio: string | null
  support_heading: string
  support_description: string
  support_audio: string | null
  support_is_visible: boolean
  introduction_text: string
  announcement: { message: string; link_label: string; link_url: string } | null
  statistics: LandingPageStatisticDto[]
  achievements: AchievementDto[]
  faqs: FAQDto[]
  reviews: UserReview[]
  posts: BlogPost[]
  products: MarketplaceProduct[]
  special_courses: Course[]
  discussions: Course[]
  // seminars section
  seminars: Banner[]
  seminar_banners: Banner[]
  we_are_with_you_banners: Banner[]
  podcasts: Course[]
}

export async function getProfileData(): Promise<ProfileData> {
  const session = await auth()

  if (!session?.accessToken) {
    redirect("/login")
  }

  try {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${session.accessToken}`,
      "Content-Type": "application/json",
    }

    // Add session ID if available
    const cookieStore = await cookies()
    const sessionId = cookieStore.get("x-session-id")?.value
    if (sessionId) {
      headers["x-session-id"] = sessionId
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_V1}/account/profile/`,
      {
        headers,
        cache: "no-store",
      }
    )

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      )
    }

    return response.json()
  } catch (error) {
    console.error("Error fetching profile:", error)
    throw new Error("خطا در بارگذاری اطلاعات پروفایل")
  }
}

export async function updateProfileField(
  field: string,
  value: string | number,
  fieldName: string
): Promise<{ success: boolean; message: string; data?: ProfileData }> {
  const session = await auth()

  if (!session?.accessToken) {
    return {
      success: false,
      message: "جلسه شما منقضی شده است. لطفا دوباره وارد شوید",
    }
  }
  try {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${session.accessToken}`,
      "Content-Type": "application/json",
    }

    // Add session ID if available
    const cookieStore = await cookies()
    const sessionId = cookieStore.get("x-session-id")?.value
    if (sessionId) {
      headers["x-session-id"] = sessionId
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_V1}/account/profile/`,
      {
        method: "PATCH",
        headers,
        body: JSON.stringify({ [field]: value }),
      }
    )

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))

      // Handle different error scenarios
      if (response.status === 400) {
        throw new Error("داده‌های وارد شده نامعتبر است")
      } else if (response.status === 401) {
        throw new Error("جلسه شما منقضی شده است. لطفا دوباره وارد شوید")
      } else if (response.status === 403) {
        throw new Error("شما مجوز بروزرسانی این فیلد را ندارید")
      } else if (response.status === 404) {
        throw new Error("پروفایل یافت نشد")
      } else if (response.status >= 500) {
        throw new Error("خطای سرور. لطفا بعدا تلاش کنید")
      } else {
        throw new Error(errorData.message || `خطا در بروزرسانی ${fieldName}`)
      }
    }

    const updatedProfile = await response.json()

    // Revalidate the profile page
    revalidatePath("/profile")

    return {
      success: true,
      message: `${fieldName} با موفقیت بروزرسانی شد`,
      data: updatedProfile,
    }
  } catch (error) {
    if (error instanceof Error) {
      return {
        success: false,
        message: error.message,
      }
    }

    return {
      success: false,
      message: `خطا در بروزرسانی ${fieldName}`,
    }
  }
}

export async function getLandingPageData(): Promise<LandingPageDto> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_V1}/pages/landing/`,
    { cache: "no-store" }
  )

  if (!response.ok) {
    throw new Error("خطا در بارگذاری اطلاعات صفحه اصلی")
  }

  const data = await response.json() as LandingPageDto

  return { ...data, reviews: (data.reviews ?? []).map(safeUserReview) }
}

export async function getHomeSlider(): Promise<HomeSlider | null> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_V1}/pages/home-slider/`,
    { cache: "no-store" }
  )

  if (!response.ok) {
    throw new Error("خطا در بارگذاری اسلایدر صفحه اصلی")
  }

  return response.json()
}

export const getLatestPosts = async (): Promise<BlogPost[]> => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_V1}/pages/landing/get_latest_posts/`
  )

  if (!response.ok) {
    throw new Error("خطا در بارگذاری اطلاعات آخرین پست ها")
  }

  return response.json()
}
