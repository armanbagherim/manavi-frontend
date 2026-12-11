"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LogIn } from "lucide-react"
import { type ComponentProps, type ReactNode } from "react"

interface LoginLinkProps {
  className?: string
  buttonVariant?: ComponentProps<typeof Button>["variant"]
  buttonSize?: ComponentProps<typeof Button>["size"]
  buttonClassName?: string
  iconColor?: string
  children?: ReactNode
}

export default function LoginLink({
  className,
  buttonVariant = "primary",
  buttonSize,
  buttonClassName,
  iconColor = "#1A1A1A",
  children = (
    <>
      <LogIn color={iconColor} className="size-4" />
      ورود / ثبت نام
    </>
  ),
}: LoginLinkProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const search = searchParams.toString()
  const currentUrl = `${pathname}${search ? `?${search}` : ""}`

  // Avoid self-referential callback on login pages
  const isLoginFlow = pathname.startsWith("/login")
  const href = isLoginFlow
    ? "/login"
    : `/login?callbackUrl=${encodeURIComponent(currentUrl)}`

  return (
    <Link href={href} className={className}>
      <Button variant={buttonVariant} size={buttonSize} className={buttonClassName}>
        {children}
      </Button>
    </Link>
  )
}


