"use client";

import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
import ReactQueryProvider from "@/components/providers/react-query-provider";

interface SessionProviderWrapperProps {
  children: ReactNode;
}

export default function SessionProviderWrapper({
  children,
}: SessionProviderWrapperProps) {
  return (
    <SessionProvider>
      <ReactQueryProvider>{children}</ReactQueryProvider>
    </SessionProvider>
  );
}
