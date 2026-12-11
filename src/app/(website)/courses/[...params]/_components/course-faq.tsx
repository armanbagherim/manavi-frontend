"use client"

import React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQ } from "@/types/course"
import { cn } from "@/lib/utils"
import { CircleHelp } from "lucide-react"

interface CourseFAQProps {
  faqs: FAQ[]
  className?: string
  id: string
}

export default function CourseFAQ({ faqs, className, id }: CourseFAQProps) {
  if (!faqs || faqs.length === 0) {
    return null
  }

  // Sort FAQs by priority
  const sortedFAQs = [...faqs].sort((a, b) => a.priority - b.priority)

  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-28 overflow-hidden rounded-3xl border border-neutral-200/70 bg-white p-4 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.35)] sm:p-6 lg:p-8",
        className
      )}
      style={{ scrollMarginTop: "112px" }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-primary/50 to-transparent" />
      <div className="mb-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
          <CircleHelp className="size-4" />
          سوالات شما
        </span>
        <h3 className="mt-3 text-xl font-extrabold text-neutral-900 sm:text-2xl">
          بانک سوالات
        </h3>
        <p className="mt-2 text-sm leading-7 text-neutral-500">
          پرسش‌های پرتکرار درباره این دوره را اینجا می‌توانید ببینید.
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-3">
        {sortedFAQs.map((faq) => (
          <AccordionItem
            key={faq.id}
            value={`faq-${faq.id}`}
            className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-[0_14px_40px_-38px_rgba(15,23,42,0.4)] transition-colors data-[state=open]:border-primary/25 data-[state=open]:bg-primary/[0.015]"
          >
            <AccordionTrigger className="cursor-pointer px-4 py-4 text-right hover:no-underline data-[state=open]:border-b data-[state=open]:border-neutral-100 sm:px-5">
              <span className="text-sm font-extrabold text-neutral-900 sm:text-base">
                {faq.question}
              </span>
            </AccordionTrigger>

            <AccordionContent className="p-0">
              <div className="p-4 sm:p-5">
                <div
                  className="text-sm leading-7 text-neutral-600 sm:text-[15px]"
                  dangerouslySetInnerHTML={{ __html: faq.answer }}
                />
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
