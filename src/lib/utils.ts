import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatNumber = (number: number) => {
  return new Intl.NumberFormat("fa-IR").format(number);
};

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("fa-IR").format(price);
};

// Validation utilities
export function validatePersianText(text: string): {
  isValid: boolean;
  error?: string;
} {
  if (!text.trim()) {
    return { isValid: false, error: "نام و نام خانوادگی الزامی است" };
  }

  // Persian text regex - allows Persian characters, spaces, and some common punctuation
  const persianRegex =
    /^[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿\s]+$/;

  if (!persianRegex.test(text)) {
    return { isValid: false, error: "لطفا فقط از حروف فارسی استفاده کنید" };
  }

  return { isValid: true };
}

export function validatePostalCode(postalCode: string): {
  isValid: boolean;
  error?: string;
} {
  if (!postalCode.trim()) {
    return { isValid: false, error: "کد پستی الزامی است" };
  }

  // Remove any non-digit characters
  const digitsOnly = postalCode.replace(/\D/g, "");

  if (digitsOnly.length !== 10) {
    return { isValid: false, error: "کد پستی باید دقیقاً ۱۰ رقم باشد" };
  }

  return { isValid: true };
}

export function validateEmail(email: string): {
  isValid: boolean;
  error?: string;
} {
  if (!email.trim()) {
    return { isValid: false, error: "آدرس ایمیل الزامی است" };
  }

  // Basic email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return { isValid: false, error: "لطفا یک آدرس ایمیل معتبر وارد کنید" };
  }

  return { isValid: true };
}
