"use client"

import { useState, type ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Compass,
  Heart,
  HeartHandshake,
  Home,
  Newspaper,
  Radio,
  ShoppingBag,
  Sparkles,
  Video,
} from "lucide-react"
import { NAVBAR_ITEMS } from "@/constants/navbar-items"
import { cn } from "@/lib/utils"

const ICONS: Record<string, ReactNode> = {
  "/": <Home className="size-4" />,
  "/courses": <BookOpen className="size-4" />,
  "/courses/paths": <Compass className="size-4" />,
  "/sessions": <Video className="size-4" />,
  "/gratitude-wall": <Heart className="size-4" />,
  "/user-reviews": <Sparkles className="size-4" />,
  "/events": <CalendarDays className="size-4" />,
  "/radio": <Radio className="size-4" />,
  "/marketplace": <ShoppingBag className="size-4" />,
  "/blogs": <Newspaper className="size-4" />,
  "/support": <HeartHandshake className="size-4" />,
}

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}

export default function DesktopNav() {
  const pathname = usePathname()
  const [openId, setOpenId] = useState<number | null>(null)

  return (
    <div className="hidden items-center gap-0.5 lg:flex">
      {NAVBAR_ITEMS.map((item) => {
        const hasChildren = Boolean(item.children?.length)
        const childActive = item.children?.some((child) =>
          isActivePath(pathname, child.href)
        )
        const active = item.href
          ? isActivePath(pathname, item.href)
          : Boolean(childActive)
        const isOpen = openId === item.id

        if (!hasChildren && item.href) {
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "relative inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[13px] font-semibold text-neutral-600 transition-colors hover:bg-neutral-100/80 hover:text-neutral-900",
                active && "bg-primary/10 text-primary hover:bg-primary/10 hover:text-primary"
              )}
            >
              {ICONS[item.href]}
              {item.title}
              {active && (
                <span className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-primary" />
              )}
            </Link>
          )
        }

        return (
          <div
            key={item.id}
            className="relative"
            onMouseEnter={() => setOpenId(item.id)}
            onMouseLeave={() => setOpenId(null)}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              aria-haspopup="true"
              className={cn(
                "inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[13px] font-semibold text-neutral-600 transition-colors hover:bg-neutral-100/80 hover:text-neutral-900",
                active && "bg-primary/10 text-primary hover:bg-primary/10 hover:text-primary"
              )}
            >
              {item.href ? ICONS[item.href] : <Sparkles className="size-4" />}
              {item.title}
              <ChevronDown
                className={cn(
                  "size-3.5 text-neutral-400 transition-transform duration-200",
                  isOpen && "rotate-180 text-primary"
                )}
              />
            </button>

            <div
              className={cn(
                "absolute end-0 top-full z-50 pt-2 transition-all duration-200",
                isOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-1 opacity-0"
              )}
            >
              <div className="w-72 overflow-hidden rounded-2xl border border-neutral-200/70 bg-white/95 p-2 shadow-[0_28px_70px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl">
                {item.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={() => setOpenId(null)}
                    className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-primary/5"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      {ICONS[child.href] ?? <Sparkles className="size-4" />}
                    </span>
                    <span className="min-w-0 flex-1 text-start">
                      <span className="block truncate text-[13px] font-bold text-neutral-800 transition-colors group-hover:text-primary">
                        {child.title}
                      </span>
                      {child.description && (
                        <span className="block truncate text-[11px] text-neutral-400">
                          {child.description}
                        </span>
                      )}
                    </span>
                    <ArrowLeft className="size-3.5 shrink-0 text-neutral-300 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-primary" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
