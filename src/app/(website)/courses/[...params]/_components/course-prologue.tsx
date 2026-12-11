"use client"

import { Card } from "@/components/ui/card"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CoursePrologueProps {
  id?: string
  prologue_text: string
  prologue_file: string
  prologue_file_name: string
}

export default function CoursePrologue({
  id,
  prologue_text,
  prologue_file,
  prologue_file_name,
}: CoursePrologueProps) {
  // Return null if both prologue_text and prologue_file are empty/null
  if (!prologue_text && !prologue_file) {
    return null
  }

  const handleDownload = async () => {
    if (!prologue_file) return

    try {
      // Fetch the file as a blob
      const response = await fetch(prologue_file)
      const blob = await response.blob()

      // Create a blob URL
      const blobUrl = URL.createObjectURL(blob)

      // Create a temporary anchor element to trigger download
      const link = document.createElement("a")
      link.href = blobUrl
      link.download = prologue_file_name || "prologue"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      // Clean up the blob URL
      URL.revokeObjectURL(blobUrl)
    } catch (error) {
      console.error("Failed to download file:", error)
      // Fallback to direct link
      window.open(prologue_file, "_blank")
    }
  }

  return (
    <Card
      id={id}
      className="relative overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-white via-white to-primary/5 p-6 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.45)] lg:p-8"
      style={{ scrollMarginTop: "112px" }}
    >
      <div className="absolute -top-16 -left-10 size-56 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative pt-4 pb-6">
        <div className="mb-4 flex items-center gap-3">
          <h3 className="text-xl lg:text-2xl font-bold text-neutral-900">
            پیش درآمد
          </h3>
        </div>
        {/* Prologue Text */}
        {prologue_text && (
          <div
            className="prose prose-sm max-w-none text-sm leading-relaxed text-neutral-600/80"
            dangerouslySetInnerHTML={{ __html: prologue_text }}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-primary/5 p-4">
          {prologue_file_name && (
            <span className="font-bold text-primary">
              {prologue_file_name}
            </span>
          )}
          {prologue_file && (
            <Button
              onClick={handleDownload}
              variant="default"
              className="group relative h-10 gap-2 rounded-full bg-gradient-to-l from-primary via-primary to-primary/85 px-6 text-sm font-extrabold text-white shadow-[0_18px_38px_-16px_rgba(14,180,141,0.85)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_45px_-16px_rgba(14,180,141,0.9)] active:translate-y-0"
            >
              <Download className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>دانلود</span>
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}