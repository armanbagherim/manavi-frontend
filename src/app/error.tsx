"use client"

import { ApplicationErrorScreen } from "@/components/shared/application-error-screen"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return <ApplicationErrorScreen error={error} reset={reset} />
}
