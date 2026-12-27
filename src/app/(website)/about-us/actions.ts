"use server"

import { FAQDto } from "@/types/faq"
import { Banner } from "@/types/banner"

export interface AboutUsDto {
  id: number
  hero_image: string
  hero_image_mobile: string
  journey_start_summary: string
  about: string
  about_video: string
  our_mission: string
  our_goals: Banner[]
  spiritual_goals_image?: string | null
}

export async function getAboutUsData(): Promise<AboutUsDto> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_V1}/pages/about-us/`
  )

  if (!response.ok) {
    throw new Error("خطا در بارگذاری اطلاعات درباره ما")
  }

  const data = await response.json()
  return data
}

export async function getFaqs(): Promise<FAQDto[]> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_V1}/base/faq/`
  )

  if (!response.ok) {
    throw new Error("خطا در بارگذاری اطلاعات درباره ما")
  }

  const data = await response.json()
  return data
}
