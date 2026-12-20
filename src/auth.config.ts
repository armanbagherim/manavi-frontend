import { jwtDecode } from "jwt-decode";
import type { NextAuthConfig } from "next-auth";
import type { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";
import { Province, City } from "@/types/location";

interface VerifyResponse {
  message: string;
  tokens: {
    refresh: string;
    access: string;
  };
  profile: {
    phone_number: string;
    email: string | null;
    full_name: string | null;
    city: City | null;
    province: Province | null;
    address_text: string;
    postal_code: string;
    is_completed_profile: boolean;
  };
}

/**
 * Refreshes the access token using the refresh token
 */
async function refreshAccessToken(token: JWT): Promise<JWT> {
  try {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${token.refreshToken}`,
      "Content-Type": "application/json",
    };

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_V1}/token/refresh/`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          refresh: token.refreshToken,
        }),
      }
    );

    if (!response.ok) throw new Error("Token refresh failed");

    const tokens = await response.json();

    const decodedToken = jwtDecode(tokens.access) as { exp?: number };

    return {
      ...token,
      accessToken: tokens.access,
      refreshToken: tokens.refresh ?? token.refreshToken,
      // exp is an absolute unix timestamp (seconds), not a duration.
      accessTokenExpires: decodedToken.exp
        ? decodedToken.exp * 1000
        : Date.now() + 60 * 60 * 1000,
    };
  } catch {
    return {
      ...token,
      error: "RefreshAccessTokenError",
    };
  }
}

export const authConfig: NextAuthConfig = {
  session: {
    strategy: "jwt",
    // Long-lived session: don't sign users out mid-task.
    maxAge: 10 * 365 * 24 * 60 * 60, // ~10 years
  },
  providers: [
    CredentialsProvider({
      credentials: {
        phone_number: {},
        otp: {},
      },

      async authorize(credentials) {
        if (!credentials?.phone_number || !credentials?.otp) {
          return null;
        }

        try {
          let sessionId: string | undefined;

          // Only try to get session ID on server-side
          if (typeof window === "undefined") {
            try {
              const { cookies } = await import("next/headers");
              const cookieStore = await cookies();
              sessionId = cookieStore.get("x-session-id")?.value;
            } catch {
              // Ignore errors if cookies can't be accessed
            }
          }

          const headers: Record<string, string> = {
            "Content-Type": "application/json",
          };

          if (sessionId) {
            headers["x-session-id"] = sessionId;
          }

          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_V1}/account/auth/verify/`,
            {
              method: "POST",
              headers,
              body: JSON.stringify({
                phone_number: credentials.phone_number,
                otp: credentials.otp,
              }),
            }
          );

          if (!response.ok) return null;

          const data: VerifyResponse = await response.json();

          // Extract tokens and profile from response
          const { tokens, profile } = data;

          if (!tokens.access || !tokens.refresh) return null;

          return {
            accessToken: tokens.access,
            refreshToken: tokens.refresh,
            profile,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, trigger, account, user, session }) => {
      if (trigger === "update") {
        return {
          ...token,
          profile: {
            ...(token.profile ?? {}),
            ...(session.user ?? {}),
          },
        };
      }

      if (token.accessToken) {
        const decodedToken = jwtDecode(token.accessToken) as { exp: number };
        token.accessTokenExpires = decodedToken.exp * 1000;
      }

      if (account && user) {
        return {
          ...token,
          accessToken: user.accessToken,
          refreshToken: user.refreshToken,
          profile: user.profile,
          user,
        };
      }

      if (
        token &&
        token.accessTokenExpires &&
        Date.now() < token.accessTokenExpires
      ) {
        return token;
      }

      // Access token has expired, try to update it
      return refreshAccessToken(token);
    },

    session: async ({ session, token }) => {
      if (token) {
        session.accessToken = token.accessToken;
        session.refreshToken = token.refreshToken;
        session.accessTokenExpires = token.accessTokenExpires;

        if (token.profile) {
          session.user = {
            ...session.user,
            ...token.profile,
          };
        }
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      return url ? url : baseUrl;
    },
  },
};
