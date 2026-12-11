/**
 * Utility functions for managing back navigation with localStorage
 */

const BACK_PATH_KEY = "manavi_back_path";

/**
 * Set the back path in localStorage
 * @param path - The path to store as the back destination
 */
export const setBackPath = (path: string): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem(BACK_PATH_KEY, path);
  }
};

/**
 * Get the stored back path from localStorage
 * @returns The stored back path or null if not found
 */
export const getBackPath = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(BACK_PATH_KEY);
  }
  return null;
};

/**
 * Clear the stored back path from localStorage
 */
export const clearBackPath = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(BACK_PATH_KEY);
  }
};

/**
 * Check if there's a stored back path available
 * @returns true if a back path exists, false otherwise
 */
export const hasBackPath = (): boolean => {
  return getBackPath() !== null;
};
