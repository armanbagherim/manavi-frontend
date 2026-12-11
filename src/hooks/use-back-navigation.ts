"use client";

import { useRouter } from "next/navigation";
import {
  setBackPath,
  getBackPath,
  clearBackPath,
  hasBackPath,
} from "@/lib/utils/back-navigation";

/**
 * Custom hook for managing back navigation with localStorage support
 */
export const useBackNavigation = () => {
  const router = useRouter();

  /**
   * Navigate back using stored path or browser history
   * @param useStoredPath - Whether to prioritize stored path from localStorage
   * @param fallbackPath - Custom fallback path if no stored path and browser back is not available
   * @param clearAfterNavigation - Whether to clear stored path after navigation
   */
  const goBack = (
    useStoredPath: boolean = false,
    fallbackPath?: string,
    clearAfterNavigation: boolean = true
  ) => {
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

  /**
   * Store the current path as a back destination
   * @param path - Optional path to store, defaults to current pathname
   */
  const storeBackPath = (path?: string) => {
    const pathToStore = path || window.location.pathname;
    setBackPath(pathToStore);
  };

  /**
   * Store the current path and navigate to a new location
   * @param targetPath - The path to navigate to
   * @param backPath - Optional custom back path to store
   */
  const navigateWithBackPath = (targetPath: string, backPath?: string) => {
    storeBackPath(backPath);
    router.push(targetPath);
  };

  return {
    goBack,
    storeBackPath,
    navigateWithBackPath,
    getBackPath,
    clearBackPath,
    hasBackPath,
  };
};
