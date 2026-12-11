"use client"

import { useState, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { Card } from '@/components/ui/card'

type DetailPageNavigationItem = {
  id: string
  label: string
  sectionId: string
  visible?: boolean
}

interface DetailPageNavigatorProps {
  navigationItems: DetailPageNavigationItem[]
}

export default function DetailPageNavigator({ navigationItems }: DetailPageNavigatorProps) {
  const [activeSection, setActiveSection] = useState<DetailPageNavigationItem['id']>(navigationItems[0]?.id)
  const navRef = useRef<HTMLDivElement>(null)

  const visibleNavigationItems = navigationItems.filter(x => x.visible !== false)

  // Track which section is currently in view
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-100px 0px -66%",
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const item = navigationItems.find(
            (item) => item.sectionId === (entry.target as HTMLElement).id
          )
          if (item) {
            setActiveSection(item.id)
          }
        }
      })
    }

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    )

    // Observe all sections
    navigationItems.forEach((item) => {
      const element = document.getElementById(item.sectionId)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [navigationItems])

  // Keep the active pill centered inside the horizontal strip
  useEffect(() => {
    const container = navRef.current
    if (!container) return
    const btn = container.querySelector<HTMLElement>(`[data-nav="${activeSection}"]`)
    if (!btn) return

    const containerRect = container.getBoundingClientRect()
    const btnRect = btn.getBoundingClientRect()
    const delta =
      btnRect.left + btnRect.width / 2 - (containerRect.left + containerRect.width / 2)
    if (Math.abs(delta) > 4) {
      container.scrollBy({ left: delta, behavior: "smooth" })
    }
  }, [activeSection])

  if (visibleNavigationItems.length === 0)
    return null

  const scrollToSection = (sectionId: string, itemId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 100 // Offset for sticky header
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })

      setActiveSection(itemId)
    }
  }

  return (
    <Card className="relative overflow-hidden rounded-3xl border-primary/15 bg-gradient-to-br from-white via-white to-primary/5 p-3 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.45)] sm:p-4">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-primary/50 to-transparent" />
      <div
        ref={navRef}
        className="relative flex items-center gap-2 overflow-x-auto scrollbar-hide"
      >
        {visibleNavigationItems.map((item) => (
          <button
            key={item.id}
            type="button"
            data-nav={item.id}
            onClick={() => scrollToSection(item.sectionId, item.id)}
            aria-current={activeSection === item.id ? "true" : undefined}
            className={cn(
              "shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm transition-all duration-300",
              activeSection === item.id
                ? "bg-primary font-extrabold text-white shadow-[0_12px_25px_-12px_rgba(14,180,141,0.85)]"
                : "bg-neutral-50 font-bold text-neutral-500 hover:bg-primary/10 hover:text-primary"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
    </Card>
  )
}
