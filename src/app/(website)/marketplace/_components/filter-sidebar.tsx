"use client";
import { Checkbox } from "@/components/ui/checkbox";
import { useCategoryFilter, type Category } from "./use-category-filter";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback, useEffect } from "react";
import queryString from "query-string";

export const FilterSidebar: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const {
    filteredCategories,
    checkedCategories,
    toggleCategory,
    getSelectedCount,
    isLoading,
    error,
  } = useCategoryFilter();

  // Update URL when categories change
  const updateURL = useCallback(
    (newCheckedCategories: string[]) => {
      const current = queryString.parse(searchParams.toString());

      if (newCheckedCategories.length > 0) {
        current.category = newCheckedCategories.join(",");
      } else {
        delete current.category;
      }

      const query = queryString.stringify(current);
      const newURL = query ? `${pathname}?${query}` : pathname;
      router.push(newURL);
    },
    [searchParams, router, pathname]
  );

  // Handle category toggle
  const handleCategoryToggle = useCallback(
    (categoryId: string) => {
      const newCheckedCategories = checkedCategories.includes(categoryId)
        ? checkedCategories.filter((id) => id !== categoryId)
        : [...checkedCategories, categoryId];

      toggleCategory(categoryId);
      updateURL(newCheckedCategories);
    },
    [checkedCategories, toggleCategory, updateURL]
  );

  // Sync with URL params when they change externally
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      const categoryIds = categoryParam.split(",").filter(Boolean);
      // Update the checked categories to match URL params
      // This will be handled by the hook's internal state
    }
  }, [searchParams]);

  return (
    <div className="w-full flex flex-col gap-3 h-max pt-2 pb-6  bg-white rounded-xl border border-accent">
      {/* Header */}
      <div className="flex items-center justify-between px-3 sm:px-4 pt-3">
        <div className="text-sm sm:text-base font-medium text-gray-900">
          دسته بندی ها
        </div>
        {getSelectedCount() > 0 && (
          <div className="text-xs sm:text-sm text-gray-600">
            {getSelectedCount()} دسته بندی
          </div>
        )}
      </div>

      <Separator className="data-[orientation=horizontal]:w-[95%] mx-auto" />

      {/* Categories List */}
      <div className="max-h-48 sm:max-h-56 md:max-h-64 lg:max-h-72 overflow-y-auto">
        {isLoading ? (
          <div className="text-center text-sm text-gray-500 py-4">
            در حال بارگذاری...
          </div>
        ) : error ? (
          <div className="text-center text-sm text-red-500 py-4">
            خطا در بارگذاری دسته بندی ها
          </div>
        ) : filteredCategories.length > 0 ? (
          filteredCategories.map((category, index) => (
            <div
              key={category.id}
              className={`
              flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 
              ${index > 0 ? "border-t border-gray-100" : ""}
              hover:bg-gray-50 transition-colors
            `}
            >
              <div className="flex items-center">
                <Checkbox
                  id={category.id}
                  checked={checkedCategories.includes(category.id)}
                  onCheckedChange={() => handleCategoryToggle(category.id)}
                  className={cn(
                    "w-4 h-4 sm:w-5 sm:h-5 border-2 transition-all relative flex items-center justify-center data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500"
                  )}
                >
                  {checkedCategories.includes(category.id) && (
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white absolute"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </Checkbox>
              </div>

              <div className="flex-1 mr-2 sm:mr-3">
                <label
                  htmlFor={category.id}
                  className="text-xs sm:text-sm text-gray-900 text-right cursor-pointer block"
                >
                  {category.name}
                  {category.products_count !== undefined && (
                    <span className="text-xs text-gray-500 mr-1">
                      ({category.products_count})
                    </span>
                  )}
                </label>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-sm text-gray-500 py-4">
            چنین دسته ای وجود ندارد
          </div>
        )}
      </div>
    </div>
  );
};
