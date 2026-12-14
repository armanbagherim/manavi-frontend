import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f3f8f6] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Image
        src="/assets/auth-shape.svg"
        alt="Auth Shape"
        width={1900}
        height={800}
        draggable={false}
        className="pointer-events-none fixed left-0 top-0 z-0 w-full select-none opacity-35"
      />

      <section className="container relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-3">
        {/* LOGO */}
        <Link href={"/"} className="self-end rounded-xl p-1 transition hover:bg-white/70" aria-label="بازگشت به خانه">
          <Image
            src={"/assets/logo.svg"}
            alt="Alireza Abdi"
            width={110}
            height={90}
          />
        </Link>
        {children}
      </section>
    </main>
  );
}
