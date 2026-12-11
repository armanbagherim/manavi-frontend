import "next-auth";
import { Province, City } from "./location";

interface Profile {
  phone_number: string;
  email: string | null;
  full_name: string | null;
  city: City | null;
  province: Province | null;
  address_text: string;
  postal_code: string;
  is_completed_profile: boolean;
}

interface Tokens {
  refresh: string;
  access: string;
}

interface VerifyResponse {
  message: string;
  tokens: Tokens;
  profile: Profile;
}

interface BaseUser {
  accessToken: string;
  refreshToken: string;
  profile: Profile;
}

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    refreshToken?: string;
    accessTokenExpires?: number;
    user: {
      id: string;
      email?: string | null;
      name?: string | null;
      image?: string | null;
      // Profile fields
      phone_number?: string;
      full_name?: string | null;
      city?: City | null;
      province?: Province | null;
      address_text?: string;
      postal_code?: string;
      is_completed_profile?: boolean;
    } & DefaultSession["user"];
  }
  interface User {
    accessToken: string;
    refreshToken: string;
    profile: Profile;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
    accessTokenExpires?: number;
    profile?: Profile;
    error?: string;
  }
}
