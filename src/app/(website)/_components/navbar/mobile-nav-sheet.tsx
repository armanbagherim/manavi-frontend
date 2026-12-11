"use client"

import { useState, type ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Compass,
  Heart,
  HeartHandshake,
  Home,
  Menu,
  Newspaper,
  Radio,
  ShoppingBag,
  Sparkles,
  Video,
} from "lucide-react"
import { NAVBAR_ITEMS } from "@/constants/navbar-items"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { useSession } from "next-auth/react"
import LoginLink from "./login-link"

interface MobileNavSheetProps {
  isMainPage?: boolean
}

const ICONS: Record<string, ReactNode> = {
  "/": <Home className="size-[18px]" />,
  "/courses": <BookOpen className="size-[18px]" />,
  "/courses/paths": <Compass className="size-[18px]" />,
  "/sessions": <Video className="size-[18px]" />,
  "/gratitude-wall": <Heart className="size-[18px]" />,
  "/user-reviews": <Sparkles className="size-[18px]" />,
  "/events": <CalendarDays className="size-[18px]" />,
  "/radio": <Radio className="size-[18px]" />,
  "/marketplace": <ShoppingBag className="size-[18px]" />,
  "/blogs": <Newspaper className="size-[18px]" />,
  "/support": <HeartHandshake className="size-[18px]" />,
}

export default function MobileNavSheet({
  isMainPage = false,
}: MobileNavSheetProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const { data: session } = useSession()

  const close = () => setIsSheetOpen(false)

  return (
    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
      <SheetTrigger asChild>
        <Button
          className={cn(
            "size-10 shrink-0 rounded-xl border border-neutral-200/70 bg-white/70 backdrop-blur lg:hidden",
            "hover:border-primary/30 hover:bg-primary/5"
          )}
          variant={"outline"}
          size={"icon"}
          aria-label="منوی اصلی"
        >
          <Menu className="h-5 w-5 text-neutral-700" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="flex w-[330px] flex-col border-s-0 bg-[#FBFAF7] p-0 sm:w-[380px]"
      >
        <SheetHeader className="border-b border-neutral-200/70 bg-white/80 px-5 pb-4 pt-5 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="relative size-12 shrink-0">
              <Image
                src="/assets/logo-fill.svg"
                alt="طریق شکرگزاری"
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>
            <div className="min-w-0 text-start">
              <SheetTitle className="text-sm font-extrabold text-neutral-900">
                طریق شکرگزاری
              </SheetTitle>
              <p className="text-[11px] text-neutral-400">
                آموزش، همراهی و رشد
              </p>
            </div>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-3 py-3">
          <nav className="space-y-1">
            {NAVBAR_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length)
              const isOpen = expandedId === item.id
              const Icon = item.href
                ? ICONS[item.href]
                : ICONS[item.children?.[0]?.href ?? ""] ?? (
                    <Sparkles className="size-[18px]" />
                  )

              if (!hasChildren && item.href) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={close}
                    className="group flex items-center gap-3 rounded-2xl bg-white px-3 py-3 text-[13px] font-bold text-neutral-700 shadow-sm ring-1 ring-neutral-200/60 transition-all hover:-translate-y-0.5 hover:text-primary hover:ring-primary/25"
                  >
                    <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {Icon}
                    </span>
                    <span className="flex-1">{item.title}</span>
                    <ArrowLeft className="size-4 text-neutral-300 transition-transform group-hover:-translate-x-0.5 group-hover:text-primary" />
                  </Link>
                )
              }

              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200/60"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3 px-3 py-3 text-start text-[13px] font-bold text-neutral-700 transition-colors hover:text-primary"
                  >
                    <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {Icon}
                    </span>
                    <span className="flex-1">{item.title}</span>
                    <ChevronDown
                      className={cn(
                        "size-4 text-neutral-400 transition-transform duration-300",
                        isOpen && "rotate-180 text-primary"
                      )}
                    />
                  </button>

                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-1 border-t border-neutral-100 px-2 py-2">
                        {item.children?.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={close}
                            className="group flex items-center gap-2.5 rounded-xl px-2 py-2.5 transition-colors hover:bg-primary/5"
                          >
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500 transition-colors group-hover:bg-primary group-hover:text-white">
                              {ICONS[child.href] ?? (
                                <Sparkles className="size-4" />
                              )}
                            </span>
                            <span className="min-w-0 flex-1 text-start">
                              <span className="block truncate text-[12px] font-bold text-neutral-700 group-hover:text-primary">
                                {child.title}
                              </span>
                              {child.description && (
                                <span className="block truncate text-[10px] text-neutral-400">
                                  {child.description}
                                </span>
                              )}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </nav>

          <div className="mt-4 rounded-2xl bg-gradient-to-br from-primary/10 via-white to-secondary/10 p-3 ring-1 ring-primary/10">
            <p className="text-[11px] leading-6 text-neutral-500">
              برای دیدن همه بخش‌ها، از جمله درباره علیرضا عبدی، تماس با ما و
              قوانین، به فوتر سایت مراجعه کنید.
            </p>
          </div>
        </div>

        <SheetFooter className="border-t border-neutral-200/70 bg-white/80 p-4 backdrop-blur">
          {!session?.user && (
            <LoginLink
              className="block w-full"
              buttonVariant={"secondary-outline"}
              buttonClassName="w-full justify-center rounded-xl border-primary/20 bg-primary/5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary/10"
            />
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
