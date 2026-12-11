"use client";

import { useEffect } from "react";

/**
 * Generates a random session ID
 */
function generateSessionId(): string {
  return (
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15)
  );
}

/**
 * Sets a cookie with the given name, value, and expiration
 */
function setCookie(name: string, value: string, days: number): void {
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);

  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
}

/**
 * Gets a cookie value by name
 */
function getCookie(name: string): string | null {
  const nameEQ = name + "=";
  const ca = document.cookie.split(";");

  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === " ") c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
  }

  return null;
}

/**
 * Component that sets the x-session-id cookie on first load
 */
export function SessionIdProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const SESSION_COOKIE_NAME = "x-session-id";

    // Check if the session ID cookie already exists
    const existingSessionId = getCookie(SESSION_COOKIE_NAME);

    // If it doesn't exist, create a new one
    if (!existingSessionId) {
      const newSessionId = generateSessionId();
      setCookie(SESSION_COOKIE_NAME, newSessionId, 1); // 1 day expiration
    }
  }, []);

  return <>{children}</>;
}
