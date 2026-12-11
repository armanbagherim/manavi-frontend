import {
  PaginatedProvinceResponse,
  PaginatedCityResponse,
} from "@/types/location";

const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!;

export const fetchProvinces = async (
  page: number = 1
): Promise<PaginatedProvinceResponse> => {
  const response = await fetch(`${BASE_URL}/base/provinces/?page=${page}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch provinces");
  }

  return response.json();
};

export const fetchCities = async (
  provinceId: number,
  page: number = 1
): Promise<PaginatedCityResponse> => {
  const response = await fetch(
    `${BASE_URL}/base/cities/?page=${page}&province=${provinceId}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch cities");
  }

  return response.json();
};
