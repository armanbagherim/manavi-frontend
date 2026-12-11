"use client";

import { usePaginatedData } from "./use-infinite-fetch";
import { Province, PaginatedProvinceResponse } from "@/types/location";

const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!;

export const useProvinces = (initialData?: PaginatedProvinceResponse) => {
  return usePaginatedData<Province>(`${BASE_URL}/base/provinces/`, initialData);
};
