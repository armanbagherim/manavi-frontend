import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { getSessionId } from "@/lib/client-cookies";
import { Province, City } from "@/types/location";

interface ProfileData {
  id: number;
  full_name: string | null;
  email: string | null;
  phone_number: string;
  city: City | null;
  province: Province | null;
  address_text: string;
  postal_code: string;
}

interface PatchProfileData {
  full_name?: string;
  email?: string;
  phone_number?: string;
  city?: number | string; // Can be city ID or city name
  province?: number | string; // Can be province ID or province name
  address_text?: string;
  postal_code?: string;
}

async function fetchProfile(accessToken?: string): Promise<ProfileData> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Only add Authorization header if accessToken is provided
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  // Add session ID if available
  const sessionId = getSessionId();
  if (sessionId) {
    headers["x-session-id"] = sessionId;
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_V1}/account/profile/`,
    {
      headers,
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch profile");
  }

  return response.json();
}

async function patchProfile(
  data: PatchProfileData,
  accessToken?: string
): Promise<ProfileData> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Only add Authorization header if accessToken is provided
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  // Add session ID if available
  const sessionId = getSessionId();
  if (sessionId) {
    headers["x-session-id"] = sessionId;
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_V1}/account/profile/`,
    {
      method: "PATCH",
      headers,
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `HTTP error! status: ${response.status}`
    );
  }

  return response.json();
}

export function useProfile() {
  const { data: session } = useSession();

  return useQuery({
    queryKey: ["profile"],
    queryFn: () => fetchProfile(session?.accessToken),
    enabled: !!session?.accessToken,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });
}

export function usePatchProfile() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: PatchProfileData) =>
      patchProfile(data, session?.accessToken),
    onMutate: async (newData) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["profile"] });

      // Snapshot the previous value
      const previousProfile = queryClient.getQueryData<ProfileData>([
        "profile",
      ]);

      // Optimistically update to the new value
      if (previousProfile) {
        const optimisticProfile = {
          ...previousProfile,
          ...newData,
          // Handle city and province type conversion for optimistic updates
          city:
            newData.city !== undefined
              ? typeof newData.city === "number" ||
                typeof newData.city === "string"
                ? null
                : (newData.city as City | null)
              : previousProfile.city,
          province:
            newData.province !== undefined
              ? typeof newData.province === "number" ||
                typeof newData.province === "string"
                ? null
                : (newData.province as Province | null)
              : previousProfile.province,
        };
        queryClient.setQueryData<ProfileData>(["profile"], optimisticProfile);
      }

      // Return a context object with the snapshotted value
      return { previousProfile };
    },
    onError: (err, newData, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousProfile) {
        queryClient.setQueryData<ProfileData>(
          ["profile"],
          context.previousProfile
        );
      }
      console.error("Profile update failed:", err);
    },
    onSettled: () => {
      // Always refetch after error or success to ensure we have the latest data
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}
