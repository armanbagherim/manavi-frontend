import { Button } from "@/components/ui/button"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { Separator } from "@/components/ui/separator"
import React from "react"
import ContactForm from "./_components/contact-form"
import Image from "next/image"
import { getProfileData } from "../actions"
import { auth } from "@/auth"
import Link from 'next/link'
import contact from '@/constants/contact'
import { toPersianDigits } from "@/components/ui/input"

export default async function ContactUs() {
  const session = await auth()

  // Try to get profile data if user is logged in
  let profileData = null
  if (session?.accessToken) {
    try {
      profileData = await getProfileData()
    } catch (error) {
      // Silently fail - user can still fill the form manually
      console.error("Error fetching profile data for contact form:", error)
    }
  }

  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "تماس با ما", isActive: true },
  ]

  return (
    <main className="container min-h-[80vh]">
      {/* Breadcrumbs and Back Button Section */}
      {/* <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div> */}

      <section className="flex flex-col gap-y-12 lg:grid lg:grid-cols-12 gap-x-12">
        <div className="flex flex-col gap-4 lg:col-span-6 p-2">
          <h1 className="text-lg sm:text-xl font-black">تماس با ما</h1>
          <Separator className="bg-gray-200" />
          {/* <div className="flex items-center flex-wrap gap-2">
            <h3 className="text-base sm:text-lg font-semibold">آدرس :</h3>
            <p className="text-sm sm:text-base">
              {contact.address}
            </p>
          </div> */}

          <div className="flex items-center flex-wrap gap-2">
            <h3 className="text-base sm:text-lg font-semibold">شماره تماس :</h3>
            <a href={`tel:${contact.phone}`} className="text-sm sm:text-base">
              {toPersianDigits(contact.phone)}
            </a>
          </div>

          <div className="flex flex-col gap-4 mt-8">
            <h3 className="text-lg font-semibold">شبکه های اجتماعی:</h3>

            <div className="grid grid-cols-2 gap-4">

              {/* Eitaa Banner */}
              <Link target="_blank" href={contact.eitaa}>
                <Image
                  src="/assets/social-banners/eitaa.svg"
                  alt="Eitaa"
                  width={240}
                  height={120}
                  className="text-white w-full h-full cursor-pointer hover:scale-105 transition-all duration-300"
                />
              </Link>


              {/* Instagram Banner */}
              <Link target="_blank" href={contact.instagram}>
                <Image
                  src="/assets/social-banners/instagram.svg"
                  alt="Instagram"
                  width={240}
                  height={120}
                  className="text-white w-full h-full cursor-pointer hover:scale-105 transition-all duration-300"
                />
              </Link>

              {/* Telegram Banner */}
              <Link target="_blank" href={contact.telegram}>
                <Image
                  src="/assets/social-banners/telegram.svg"
                  alt="Telegram"
                  width={240}
                  height={120}
                  className="text-white w-full h-full cursor-pointer hover:scale-105 transition-all duration-300"
                />
              </Link>

              {/* Soroush Banner */}
              <Link target="_blank" href={contact.soroosh}>
                <Image
                  src="/assets/social-banners/soroosh.svg"
                  alt="Soroush"
                  width={240}
                  height={120}
                  className="text-white w-full h-full cursor-pointer hover:scale-105 transition-all duration-300"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 h-full bg-[#FBFBFB] p-4 rounded-lg">
          <ContactForm
            initialData={{
              full_name: profileData?.full_name || "",
              email: profileData?.email || "",
              message: "",
            }}
          />
        </div>
      </section>
    </main>
  )
}
