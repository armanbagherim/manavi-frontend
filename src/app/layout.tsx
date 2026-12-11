import type { Metadata } from "next"
import localFont from "next/font/local"

import "./globals.css"
import "@vidstack/react/player/styles/base.css"
import "@vidstack/react/player/styles/default/theme.css"
import "@vidstack/react/player/styles/default/layouts/video.css"
import "@vidstack/react/player/styles/default/layouts/audio.css"
import "@arraypress/waveform-player/dist/waveform-player.css"
import { NextAuthProvider } from "@/components/providers/session-provider"
import { Toaster } from "@/components/ui/sonner"
import ReactQueryProvider from "@/components/providers/react-query-provider"
import { SessionIdProvider } from "@/components/shared/session-id-provider"
import SplashScreen from "@/components/shared/splash-screen"

const Vazir = localFont({
  src: [
    {
      path: "../../public/font/Vazirmatn-Thin.woff2",
      style: "normal",
      weight: "100",
    },
    {
      path: "../../public/font/Vazirmatn-ExtraLight.woff2",
      style: "normal",
      weight: "200",
    },
    {
      path: "../../public/font/Vazirmatn-Light.woff2",
      style: "normal",
      weight: "300",
    },
    {
      path: "../../public/font/Vazirmatn-Regular.woff2",
      style: "normal",
      weight: "400",
    },
    {
      path: "../../public/font/Vazirmatn-Medium.woff2",
      style: "normal",
      weight: "500",
    },
    {
      path: "../../public/font/Vazirmatn-SemiBold.woff2",
      style: "normal",
      weight: "600",
    },
    {
      path: "../../public/font/Vazirmatn-Bold.woff2",
      style: "normal",
      weight: "700",
    },
    {
      path: "../../public/font/Vazirmatn-ExtraBold.woff2",
      style: "normal",
      weight: "800",
    },
    {
      path: "../../public/font/Vazirmatn-Black.woff2",
      style: "normal",
      weight: "900",
    },
  ],
})

const Sayeh = localFont({
  src: [
    {
      path: "../../public/font/sayeh/Mj_Sayeh-1_0.ttf",
      style: "normal",
      weight: "400",
    },
  ],
  variable: "--font-sayeh",
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://manavi-learning.com"
  ),
  title: {
    default: "آموزش معنوی و طریق شکرگزاری | علیرضا عبدی",
    template: "%s | طریق شکرگزاری",
  },
  description:
    "دوره‌های آموزشی، جلسات آنلاین صبحگاهی و عصرگاهی، پادکست و کتاب‌های طریق شکرگزاری با تدریس علیرضا عبدی. دستاوردها، نظرات شرکت‌کنندگان و امکان حمایت مالی.",
  keywords:
    "شکرگزاری, آموزش معنوی, علیرضا عبدی, طریق شکرگزاری, دوره آموزشی, جلسات آنلاین, پادکست معنوی",
  openGraph: {
    title: "آموزش معنوی و طریق شکرگزاری | علیرضا عبدی",
    description:
      "دوره‌های آموزشی، جلسات آنلاین، پادکست و کتاب‌های طریق شکرگزاری با تدریس علیرضا عبدی.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://manavi-learning.com",
    siteName: "طریق شکرگزاری",
    locale: "fa_IR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "آموزش معنوی و طریق شکرگزاری | علیرضا عبدی",
    description:
      "دوره‌های آموزشی، جلسات آنلاین، پادکست و کتاب‌های طریق شکرگزاری با تدریس علیرضا عبدی.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <meta name="enamad" content="60328679" />
      </head>
      <body className={`${Vazir.className} ${Sayeh.variable} antialiased`}>
        <ReactQueryProvider>
          <NextAuthProvider>
            <SessionIdProvider>{children}</SessionIdProvider>
          </NextAuthProvider>
        </ReactQueryProvider>
        <SplashScreen />
        <Toaster />
      </body>
    </html>
  )
}
