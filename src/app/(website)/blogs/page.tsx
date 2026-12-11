import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BackButton } from "@/components/shared";
import { BlogGrid } from "./_components/blog-grid";
import { FilterSidebar } from "./_components/filter-sidebar";
import BlogSearchSort from "./_components/blog-search-sort";
import { getInitialBlogs } from "./data/blogs";
import { BlogFilters } from "@/types/blog";

interface BlogsPageProps {
  searchParams: Promise<{
    category?: string;
    author?: string;
    ordering?: string;
    search?: string;
  }>;
}

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "مقالات", isActive: true },
  ];

  // Extract filters from URL parameters using Next.js 15 syntax
  const params = await searchParams;
  const filters: BlogFilters = {
    ...(params.category &&
      params.category !== "all" && { category: params.category }),
    ...(params.author && params.author !== "all" && { author: params.author }),
    ...(params.ordering &&
      params.ordering !== "all" && { ordering: params.ordering }),
    ...(params.search &&
      params.search.trim() && { search: params.search.trim() }),
  };

  // Fetch initial data on the server with ISR optimization
  // This will be cached and revalidated every 5 minutes
  let initialData;
  try {
    initialData = await getInitialBlogs(filters);
  } catch (error) {
    console.error("Failed to fetch initial blogs:", error);
    // For ISR, continue without initial data, client will handle the error
    // This allows the page to be generated even if the API is temporarily unavailable
  }

  return (
    <main className="container min-h-[80vh] px-4 sm:px-6 lg:px-8">
      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div>

      {/* Page Content */}
      <section className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        <div className="w-full lg:w-80 xl:w-[320px] lg:flex-shrink-0">
          <div className="sticky top-8">
            <FilterSidebar />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="mb-6">
            <BlogSearchSort />
          </div>
          <BlogGrid initialData={initialData} />
        </div>
      </section>
    </main>
  );
}
