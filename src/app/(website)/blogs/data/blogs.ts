import { auth } from "@/auth";
import { BlogPostDetail, BlogListResponse, BlogFilters } from "@/types/blog";

const NEXT_PUBLIC_API_V1 = process.env.NEXT_PUBLIC_API_V1;

if (!NEXT_PUBLIC_API_V1) {
  throw new Error("NEXT_PUBLIC_API_V1 environment variable is not defined");
}

/**
 * Fetch initial blog posts for server-side rendering with ISR optimization
 */
export async function getInitialBlogs(
  filters: BlogFilters = {}
): Promise<BlogListResponse> {
  try {
    const searchParams = new URLSearchParams();

    // Add filters to query parameters
    if (filters.category) searchParams.append("category", filters.category);
    if (filters.author) searchParams.append("author", filters.author);
    if (filters.ordering) searchParams.append("ordering", filters.ordering);
    if (filters.search) searchParams.append("search", filters.search);
    if (filters.page) searchParams.append("page", filters.page.toString());

    const queryString = searchParams.toString();
    const url = `${NEXT_PUBLIC_API_V1}/blog/list/${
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
        ...headers,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch blogs: ${response.status}`);
    }

    const data: BlogListResponse = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching initial blogs:", error);
    throw error;
  }
}

/**
 * Fetch a single blog post by ID with ISR optimization
 */
export async function getBlogById(id: string): Promise<BlogPostDetail> {
  try {
    const url = `${NEXT_PUBLIC_API_V1}/blog/detail/${id}/`;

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
        ...headers,
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Blog post not found");
      }
      throw new Error(`Failed to fetch blog: ${response.status}`);
    }

    const data: BlogPostDetail = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching blog by ID:", error);
    throw error;
  }
}

/**
 * Generate metadata for blog posts
 */
export async function generateBlogMetadata(id: string) {
  try {
    const blog = await getBlogById(id);

    return {
      title: blog.title,
      description: blog.sub_title,
      openGraph: {
        title: blog.title,
        description: blog.sub_title,
        images: blog.image_url ? [blog.image_url] : [],
        type: "article",
        publishedTime: blog.created_at,
        modifiedTime: blog.updated_at,
        authors: [blog.author.username],
      },
    };
  } catch (error) {
    console.error("Error generating blog metadata:", error);
    return {
      title: "مقاله",
      description: "مقاله مورد نظر یافت نشد",
    };
  }
}

/**
 * Fetch blog categories with pagination and search support
 */
export async function getBlogCategories(
  search?: string,
  page: number = 1
): Promise<{
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    id: number;
    title: string;
    slug: string;
    is_active: boolean;
    posts_count: number;
    created_at: string;
  }>;
}> {
  try {
    const searchParams = new URLSearchParams();

    if (search) {
      searchParams.append("search", search);
    }
    if (page > 1) {
      searchParams.append("page", page.toString());
    }

    const queryString = searchParams.toString();
    const url = `${NEXT_PUBLIC_API_V1}/blog/categories/${
      queryString ? `?${queryString}` : ""
    }`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      // Cache for 5 minutes
      next: {
        revalidate: 300,
        tags: ["blog-categories"],
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch categories: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching blog categories:", error);
    throw error;
  }
}
