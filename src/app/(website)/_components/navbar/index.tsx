import Image from "next/image"
import Link from "next/link"
import DesktopNav from "./desktop-nav"
import MobileNavSheet from "./mobile-nav-sheet"
import ProfileDropdown from "./profile-dropdown"
import MobileProfileDropdown from "./mobile-profile-dropdown"
import { auth } from "@/auth"
import BasketButton from "./basket-button"
import LoginLink from "./login-link"

interface NavbarProps {
  isMainPage?: boolean
}

export default async function Navbar({ isMainPage = false }: NavbarProps) {
  const session = await auth()

  return (
    <nav className="sticky top-0 z-50 flex h-16 w-full items-center justify-between gap-3 rounded-2xl border border-white/70 bg-white/80 px-3 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/70">
      <MobileNavSheet isMainPage={isMainPage} />

      <div className="flex min-w-0 items-center gap-2 max-lg:absolute max-lg:left-1/2 max-lg:top-1/2 max-lg:-translate-x-1/2 max-lg:-translate-y-1/2">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2 rounded-xl px-1 py-1 transition-opacity hover:opacity-90"
        >
          <span className="relative block size-10 shrink-0">
            <Image
              src="/assets/logo-fill.svg"
              alt="طریق شکرگزاری"
              fill
              sizes="40px"
              className="object-contain transition-transform duration-300 group-hover:scale-105"
              priority
            />
          </span>
          <span className="hidden min-w-0 leading-tight sm:block">
            <span className="block truncate text-[13px] font-extrabold text-neutral-900">
              طریق شکرگزاری
            </span>
            <span className="block truncate text-[10px] font-medium text-neutral-400">
              آموزش، همراهی و رشد
            </span>
          </span>
        </Link>

        <span className="mx-1 hidden h-6 w-px bg-neutral-200/80 lg:block" />

        <DesktopNav />
      </div>

      <div className="flex items-center gap-2">
        <BasketButton isMainPage={isMainPage} />
        {session?.user && <MobileProfileDropdown isMainPage={isMainPage} />}
        {session?.user ? (
          <div className="hidden md:block">
            <ProfileDropdown />
          </div>
        ) : (
          <LoginLink
            className="hidden md:block"
            buttonVariant="primary"
            buttonSize="sm"
            iconColor="#FFFFFF"
            buttonClassName="h-10 rounded-xl bg-secondary px-4 text-[13px] font-bold text-neutral-900 hover:bg-secondary-700"
          />
        )}
      </div>
    </nav>
  )
}
