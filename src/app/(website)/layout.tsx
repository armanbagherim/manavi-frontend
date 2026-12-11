import { Fragment, ReactNode } from "react"
import Navbar from "./_components/navbar"
import Footer from "./_components/footer"
import SessionProviderWrapper from "./_components/session-provider"
import { headers } from "next/headers"
import { getLandingPageData } from "./actions"
import AOSProvider from "@/components/providers/aos-provider"
import SupportFab from "@/components/shared/support-fab"

export default async function WebsiteLayout({
  children,
}: {
  children: ReactNode
}) {
  const headersList = await headers()
  const pathname =
    headersList.get("x-pathname") || headersList.get("x-invoke-path") || ""
  const isMainPage = pathname === "/" || pathname === "/about-us"

  const data = await getLandingPageData()

  return (
    <SessionProviderWrapper>
      <Fragment>

        <div className="min-h-dvh max-w-screen flex flex-col relative bg-[#FAFAFA]">
          <AOSProvider />

          {data.announcement?.message && (
            <aside className="homepage-announcement" dir="rtl" aria-label="اطلاعیه">
              <span>{data.announcement.message}</span>
              {data.announcement.link_label && data.announcement.link_url && (
                <a href={data.announcement.link_url}>{data.announcement.link_label} ←</a>
              )}
            </aside>
          )}

          <div className="relative z-50 h-0">
            <header className="container absolute inset-x-0 top-0">
              <Navbar isMainPage={isMainPage} />
            </header>
          </div>

          <div className={`flex-1 grow mt-[68px]`}>
            {children}
          </div>

          <div className="container mt-6">
            <Footer />
          </div>

          <SupportFab />
        </div>
      </Fragment>
    </SessionProviderWrapper>
  )
}
