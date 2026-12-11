import * as React from "react";
import { ChevronLeft, Home } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  isActive?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumb = React.forwardRef<HTMLDivElement, BreadcrumbProps>(
  ({ items, className, ...props }, ref) => {
    return (
      <nav
        ref={ref}
        aria-label="مسیر صفحه"
        className={cn(
          "flex w-full min-w-0 flex-1 flex-wrap items-center gap-1 rounded-2xl",
          "border border-neutral-200/70 bg-white/85 px-2.5 py-2",
          "shadow-[0_14px_36px_-28px_rgba(15,23,42,0.45)] backdrop-blur",
          className
        )}
        {...props}
      >
        {items.map((item, index) => {
          const isFirst = index === 0;
          return (
            <React.Fragment key={`${item.label}-${index}`}>
              {index > 0 && (
                <ChevronLeft
                  className="mx-0.5 size-3.5 shrink-0 text-neutral-300"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              )}
              {item.href && !item.isActive ? (
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-semibold",
                    "text-neutral-500 transition-colors hover:bg-primary/5 hover:text-primary sm:text-xs"
                  )}
                >
                  {isFirst && <Home className="size-3.5" strokeWidth={1.8} />}
                  <span className="truncate">{item.label}</span>
                </Link>
              ) : (
                <span
                  aria-current={item.isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex max-w-[14rem] items-center gap-1.5 truncate rounded-lg px-2.5 py-1",
                    "text-[11px] font-extrabold sm:text-xs",
                    item.isActive
                      ? "bg-primary/10 text-primary"
                      : "text-neutral-700"
                  )}
                >
                  {isFirst && <Home className="size-3.5" strokeWidth={1.8} />}
                  <span className="truncate">{item.label}</span>
                </span>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    );
  }
);

Breadcrumb.displayName = "Breadcrumb";

export { Breadcrumb };
