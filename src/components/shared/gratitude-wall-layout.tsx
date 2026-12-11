"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

export function MasonryNote({ postId, children }: { postId: number; children: ReactNode }) {
  const contentRef = useRef<HTMLDivElement>(null)
  const [rows, setRows] = useState(1)

  useEffect(() => {
    const element = contentRef.current
    if (!element) return
    const measure = () => setRows(Math.max(1, Math.ceil((element.offsetHeight + 28) / 36)))
    measure()
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure)
      return () => window.removeEventListener("resize", measure)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-w-0" style={{ gridRowEnd: `span ${rows}` }}>
      <div ref={contentRef} className={cn(postId % 3 === 0 ? "sm:rotate-[1deg]" : postId % 3 === 1 ? "sm:-rotate-[1deg]" : "sm:rotate-[0.4deg]")}>
        {children}
      </div>
    </div>
  )
}
