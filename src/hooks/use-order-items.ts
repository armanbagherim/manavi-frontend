"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { fetchOrderItems } from "@/lib/api/order";

export function useOrderItems() {
  const { data: session } = useSession();

  return useQuery({
    queryKey: ["order-items"],
    queryFn: () => fetchOrderItems(session?.accessToken),
    enabled: !!session?.accessToken,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}
