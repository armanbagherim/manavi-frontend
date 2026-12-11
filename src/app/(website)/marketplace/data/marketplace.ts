import { auth } from "@/auth";
import {
  MarketplaceProductDetail,
  MarketplaceListResponse,
  MarketplaceFilters,
} from "@/types/marketplace";
const NEXT_PUBLIC_API_V1 = process.env.NEXT_PUBLIC_API_V1;

if (!NEXT_PUBLIC_API_V1) {
  throw new Error("NEXT_PUBLIC_API_V1 environment variable is not defined");
}

/**
 * Fetch marketplace products list
 */
export async function getMarketplaceProductsList(
  filters: MarketplaceFilters = {}
): Promise<MarketplaceListResponse> {
  const searchParams = new URLSearchParams();

  if (filters.category) searchParams.append("category", filters.category);
  if (filters.type) searchParams.append("type", filters.type);
  if (filters.ordering) searchParams.append("ordering", filters.ordering);
  if (filters.search) searchParams.append("search", filters.search);
  if (filters.page) searchParams.append("page", filters.page.toString());

  const queryString = searchParams.toString();
  const url = `${NEXT_PUBLIC_API_V1}/shop/products/${
    queryString ? `?${queryString}` : ""
  }`;

  const session = await auth();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  };
  if (session?.accessToken) {
    headers.Authorization = `Bearer ${session.accessToken}`;
  }

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      ...headers,
    },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch marketplace products: ${response.statusText}`
    );
  }

  return response.json();
}

/**
 * Fetch initial marketplace products for server-side rendering
 */
export async function getInitialMarketplaceProducts(
  filters: MarketplaceFilters = {}
): Promise<MarketplaceListResponse> {
  return getMarketplaceProductsList({ ...filters, page: 1 });
}

/**
 * Fetch a single marketplace product by ID
 */
/**
 * Response type for marketplace product fetching
 */
export type MarketplaceProductResponse = {
  success: boolean;
  status:
    | "success"
    | "not_found"
    | "server_error"
    | "invalid_response"
    | "unknown_error";
  data?: MarketplaceProductDetail;
  message?: string;
};

/**
 * Fetch a single marketplace product by ID
 */
export async function getMarketplaceProductById(
  id: string,
  options?: { cache?: RequestCache }
): Promise<MarketplaceProductResponse> {
  const session = await auth();

  try {
    const url = `${NEXT_PUBLIC_API_V1}/shop/products/${id}/`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (session?.accessToken) {
      headers.Authorization = `Bearer ${session.accessToken}`;
    }

    // Import cookies locally to avoid client-side import issues
    const { cookies } = await import("next/headers");
    const cookieStore = await cookies();
    // Get session ID from cookie and add to headers
    const sessionId = cookieStore.get("x-session-id")?.value;
    if (sessionId) {
      headers["x-session-id"] = sessionId;
    }

    const response = await fetch(url, {
      method: "GET",
      headers,
    });

    if (!response.ok) {
      if (response.status === 404) {
        return {
          success: false,
          status: "not_found",
          message: "محصول مورد نظر یافت نشد",
        };
      }
      if (response.status >= 500) {
        return {
          success: false,
          status: "server_error",
          message: "خطا در ارتباط با سرور",
        };
      }
      return {
        success: false,
        status: "unknown_error",
        message: `خطا در ارتباط با سرور (کد: ${response.status})`,
      };
    }

    try {
      const data: MarketplaceProductDetail = await response.json();
      return {
        success: true,
        status: "success",
        data,
      };
    } catch (error) {
      return {
        success: false,
        status: "invalid_response",
        message: "خطا در پردازش پاسخ سرور",
      };
    }
  } catch (error) {
    return {
      success: false,
      status: "unknown_error",
      message: "خطا در ارتباط با سرور",
    };
  }
}

/**
 * Generate metadata for marketplace products
 */
export async function generateMarketplaceMetadata(id: string) {
  const result = await getMarketplaceProductById(id, {
    cache: "force-cache",
  });

  if (result.success && result.data) {
    return {
      title: result.data.title,
      description: result.data.sub_title,
      openGraph: {
        title: result.data.title,
        description: result.data.sub_title,
        images: result.data.image_url ? [result.data.image_url] : [],
        type: "website",
      },
    };
  }

  return {
    title: "محصول",
    description: "محصول مورد نظر یافت نشد",
  };
}

/**
 * Fetch marketplace categories with pagination support
 */
export async function getMarketplaceCategories(page: number = 1): Promise<{
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    id: number;
    title: string;
    slug: string;
    is_active: boolean;
    products_count: number;
    created_at: string;
  }>;
}> {
  try {
    const searchParams = new URLSearchParams();

    if (page > 1) {
      searchParams.append("page", page.toString());
    }

    const queryString = searchParams.toString();
    const url = `${NEXT_PUBLIC_API_V1}/shop/categories/${
      queryString ? `?${queryString}` : ""
    }`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch categories: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching marketplace categories:", error);
    throw error;
  }
}
