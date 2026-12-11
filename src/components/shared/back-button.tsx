"use client";

import { Button } from "@/components/ui/button";
import { ArrowDownIcon } from "@/icons";
import { useRouter } from "next/navigation";
import {
  getBackPath,
  clearBackPath,
  hasBackPath,
} from "@/lib/utils/back-navigation";
import { cn } from "@/lib/utils";

interface BackButtonProps {
  /**
   * If true, first check localStorage for a stored back path
   * If false or no stored path, use browser's back() method
   */
  useStoredPath?: boolean;

  /**
   * Custom fallback path to navigate to if no stored path and browser back is not available
   */
  fallbackPath?: string;

  /**
   * Whether to clear the stored path after navigation
   * @default true
   */
  clearAfterNavigation?: boolean;

  /**
   * Custom text for the button
   * @default "بازگشت"
   */
  children?: React.ReactNode;

  /**
   * Additional CSS classes
   */
  className?: string;

  /**
   * Button variant
   * @default "ghost"
   */
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | "black"
    | "outline-black"
    | "secondary-accent"
    | "ghost-fill";

  /**
   * Button size
   * @default "default"
   */
  size?: "default" | "sm" | "lg" | "icon";

  /**
   * Whether the button is disabled
   */
  disabled?: boolean;

  /**
   * Additional button props
   */
  [key: string]: unknown;
}

export const BackButton: React.FC<BackButtonProps> = ({
  useStoredPath = false,
  fallbackPath,
  clearAfterNavigation = true,
  children = "بازگشت",
  className,
  variant = "link",
  size = "default",
  disabled = false,
  ...props
}) => {
  const router = useRouter();

  const handleBackNavigation = () => {
    if (useStoredPath && hasBackPath()) {
      // Use stored path from localStorage
      const storedPath = getBackPath();
      if (storedPath) {
        if (clearAfterNavigation) {
          clearBackPath();
        }
        router.push(storedPath);
        return;
      }
    }

    // Fallback to browser back or custom path
    if (window.history.length > 1) {
      router.back();
    } else if (fallbackPath) {
      router.push(fallbackPath);
    } else {
      // Default fallback to home page
      router.push("/");
    }
  };

  return (
    <Button
      onClick={handleBackNavigation}
      variant={variant}
      size={size}
      disabled={disabled}
      className={cn(
        "inline-flex h-auto shrink-0 items-center gap-2 rounded-2xl px-3 py-2",
        "border border-neutral-200/70 bg-white/85 text-primary shadow-[0_14px_36px_-28px_rgba(15,23,42,0.45)] backdrop-blur",
        "transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        className
      )}
      {...props}
    >
      <span className="flex size-6 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <ArrowDownIcon className="size-3.5 rotate-90" color="#0eb48d" />
      </span>
      <span className="text-[11px] font-extrabold leading-none sm:text-xs">
        {children}
      </span>
    </Button>
  );
};
