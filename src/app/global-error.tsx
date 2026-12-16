"use client"

import { ApplicationErrorScreen } from "@/components/shared/application-error-screen"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <ApplicationErrorScreen error={error} reset={reset} />
      </body>
    </html>
  )
}
