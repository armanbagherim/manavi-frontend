"use client"

import React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import routes from "@/constants/routes"
import { ChevronLeft } from 'lucide-react'
import { FAQDto } from "@/types/faq"

type FaqSectionProps = {
  faqs: FAQDto[]
  className?: string
  /**
   * If provided, renders a CTA button aligned with the title.
   */
  displayCta?: boolean
  /**
   * Accordion type: "single" for one open at a time, or "multiple".
   */
  type?: "single" | "multiple"
  /**
   * If type=="single", whether it collapses when toggled.
   */
  collapsible?: boolean
  /**
   * Keys that are open by default. For single mode, pass a single id as string.
   */
  defaultValue?: string | string[]
}

export default function FaqSection({
  faqs,
  className,
  displayCta = true,
  type = "single",
  collapsible = true,
  defaultValue,
}: FaqSectionProps) {

  if (!faqs?.length) return null

  return (
    <section
      className={cn("container", className)}
      dir="rtl"
      data-aos="fade-up"
    >
      <div className="overflow-hidden rounded-3xl border border-neutral-200/70 bg-white">
        <div className="flex items-center justify-between gap-4 px-4 pt-5 sm:px-6 sm:pt-6">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-neutral-900 sm:text-xl">
              سوالات متداول
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              پاسخ رایج‌ترین سوال‌ها را اینجا پیدا کنید
            </p>
          </div>

          {displayCta ? (
            <Button
              asChild
              variant="black"
              className="h-9 shrink-0 rounded-xl px-3.5 text-sm"
            >
              <Link href={routes.faq}>
                مشاهده همه
                <ChevronLeft className="size-4" />
              </Link>
            </Button>
          ) : null}
        </div>

        <Accordion
          type={type}
          collapsible={collapsible}
          defaultValue={defaultValue as any}
          className="mt-4 w-full px-4 pb-4 sm:px-6 sm:pb-6"
        >
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={String(faq.id)}
              className="border-neutral-100 px-1 transition-colors data-[state=open]:bg-neutral-50/60 sm:px-2"
            >
              <AccordionTrigger className="text-right text-sm font-semibold leading-6 text-neutral-900 hover:no-underline sm:text-[15px] [&>svg]:size-5 [&>svg]:text-neutral-400">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-right text-sm leading-7 text-neutral-600 sm:text-[15px]">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}


