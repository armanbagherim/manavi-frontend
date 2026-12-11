import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen flex justify-center items-center md:items-start px-4 sm:px-6 lg:px-8">
      <Image
        src="/assets/auth-shape.svg"
        alt="Auth Shape"
        width={1900}
        height={800}
        draggable={false}
        className="w-full select-none fixed top-0 left-0 z-10"
      />

      <section className="container relative z-50 w-full flex flex-col gap-2 max-w-7xl mx-auto">
        {/* LOGO */}
        <Link href={"/"} className="self-end">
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
