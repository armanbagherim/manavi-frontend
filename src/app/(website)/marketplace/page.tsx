import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BackButton } from "@/components/shared";
import { FilterSidebar } from "./_components/filter-sidebar";
import { MarketplaceGrid } from "./_components/marketplace-grid";
import MarketplaceSearchSort from "./_components/marketplace-search-sort";
import { getInitialMarketplaceProducts } from "./data/marketplace";
import { MarketplaceFilters } from "@/types/marketplace";

interface MarketplacePageProps {
  searchParams: Promise<{
    category?: string;
    type?: string;
    ordering?: string;
    search?: string;
  }>;
}

export default async function MarketplacePage({
  searchParams,
}: MarketplacePageProps) {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "فروشگاه", isActive: true },
  ];

  // Extract filters from URL parameters
  const params = await searchParams;
  const filters: MarketplaceFilters = {
    ...(params.category &&
      params.category !== "all" && { category: params.category }),
    ...(params.type && params.type !== "all" && { type: params.type }),
    ...(params.ordering &&
      params.ordering !== "all" && { ordering: params.ordering }),
    ...(params.search &&
      params.search.trim() && { search: params.search.trim() }),
  };

  // Fetch initial data on the server
  let initialData;
  try {
    initialData = await getInitialMarketplaceProducts(filters);
  } catch (error) {
    console.error("Failed to fetch initial marketplace products:", error);
    // Continue without initial data, client will handle the error
  }

  return (
    <main className="container min-h-dvh">
      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div>

      {/* Desktop Layout: 80% products, 20% filters (filters first) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-8">
        <div className="lg:col-span-3">
          <div className="sticky top-8">
            <FilterSidebar />
          </div>
        </div>

        <div className="lg:col-span-9">
          <div className="mb-6">
            <MarketplaceSearchSort />
          </div>
          <MarketplaceGrid initialData={initialData} />
        </div>
      </div>
    </main>
  );
}
