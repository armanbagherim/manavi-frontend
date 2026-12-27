import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "دریافت برنامه طریق شکرگزاری",
  description: "دریافت برنامه رسمی طریق شکرگزاری از فروشگاه‌های معتبر یا نصب نسخه وب.",
  robots: { index: false, follow: true },
  manifest: "/app.webmanifest",
  icons: { apple: "/app-pwa-icon-512.png" },
}

export default function DownloadLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
