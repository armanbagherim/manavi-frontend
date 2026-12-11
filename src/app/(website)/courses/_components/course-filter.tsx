"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import queryString from "query-string";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { useCategoryFilter, type Category } from "./use-category-filter";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { SearchInput } from "./search-input";

export default function CourseFilter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Define filter type
  type FilterType = {
    category: string;
    type: string;
    status: string;
    level: string;
  };

  // Initialize state from URL params
  const [filters, setFilters] = useState<FilterType>({
    category: searchParams.get("category") || "",
    type: searchParams.get("type") || "",
    status: searchParams.get("status") || "",
    level: searchParams.get("level") || "",
  });

  const {
    filteredCategories,
    checkedCategories,
    searchQuery,
    setSearchQuery,
    toggleCategory,
    getSelectedCount,
    isLoading,
    error,
  } = useCategoryFilter();

  // Update URL when filters change
  const updateURL = useCallback(
    (newFilters: FilterType) => {
      const current = queryString.parse(searchParams.toString());
      const updated = { ...current, ...newFilters };

      // Remove empty values
      Object.keys(updated).forEach((key) => {
        if (
          updated[key as keyof typeof updated] === "" ||
          updated[key as keyof typeof updated] === "all" ||
          updated[key as keyof typeof updated] === "default"
        ) {
          delete updated[key as keyof typeof updated];
        }
      });

      const query = queryString.stringify(updated);
      const newURL = query ? `${pathname}?${query}` : pathname;
      router.push(newURL);
    },
    [searchParams, router, pathname]
  );

  // Handle filter changes
  const handleFilterChange = useCallback(
    (filterType: keyof FilterType, value: string) => {
      const newFilters = { ...filters, [filterType]: value };
      setFilters(newFilters);
      updateURL(newFilters);
    },
    [filters, updateURL]
  );

  // Update URL when categories change
  const updateCategoryURL = useCallback(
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
      updateCategoryURL(newCheckedCategories);
    },
    [checkedCategories, toggleCategory, updateCategoryURL]
  );

  // Sync state with URL params when they change externally
  useEffect(() => {
    setFilters({
      category: searchParams.get("category") || "",
      type: searchParams.get("type") || "",
      status: searchParams.get("status") || "",
      level: searchParams.get("level") || "",
    });
  }, [searchParams]);

  return (
    <div className="bg-white/30 backdrop-blur-sm rounded-xl px-5 pt-3 pb-7 border border-neutral-200">
      <h3 className="text-lg font-semibold mb-6 text-gray-800">
        فیلتر دوره ها
      </h3>

      <div className="flex flex-col space-y-6">
        {/* Category Filter - Accordion */}
        <div className="space-y-2">
          <Label>دسته بندی</Label>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="category" className="border-none">
              <AccordionTrigger className="border-input data-[placeholder]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-full items-center justify-between gap-2 rounded-lg border-2 bg-transparent px-3 py-2 text-sm whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:ring-[1px] disabled:cursor-not-allowed disabled:opacity-50 h-12 no-underline hover:no-underline">
                {getSelectedCount() > 0 ? (
                  <span className="text-sm text-gray-700">
                    {getSelectedCount()} دسته بندی انتخاب شده
                  </span>
                ) : (
                  <span className="text-sm text-neutral-400">
                    انتخاب دسته بندی
                  </span>
                )}
              </AccordionTrigger>
              <AccordionContent className="pt-2">
                <div className="bg-white rounded-lg">
                  {/* Search Input */}
                  <div className="p-3 border-b border-gray-100">
                    <SearchInput
                      value={searchQuery}
                      onChange={setSearchQuery}
                      placeholder="جستجو در دسته بندی"
                    />
                  </div>

                  {/* Categories List */}
                  <div className="max-h-48 overflow-y-auto">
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
                          flex items-center justify-between px-3 py-2 
                          ${index > 0 ? "border-t border-gray-100" : ""}
                          hover:bg-gray-50 transition-colors
                        `}
                        >
                          <div className="flex items-center">
                            <Checkbox
                              id={category.id}
                              checked={checkedCategories.includes(category.id)}
                              onCheckedChange={() =>
                                handleCategoryToggle(category.id)
                              }
                              className={cn(
                                "w-4 h-4 border-2 transition-all relative flex items-center justify-center data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500"
                              )}
                            >
                              {checkedCategories.includes(category.id) && (
                                <svg
                                  className="w-2.5 h-2.5 text-white absolute"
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

                          <div className="flex-1 mr-2">
                            <label
                              htmlFor={category.id}
                              className="text-sm text-gray-900 text-right cursor-pointer block"
                            >
                              {category.name}
                              {category.courses_count !== undefined && (
                                <span className="text-xs text-gray-500 mr-1">
                                  ({category.courses_count})
                                </span>
                              )}
                            </label>
                          </div>
                        </div>
                      ))
                    ) : searchQuery ? (
                      <div className="text-center text-sm text-gray-500 py-4">
                        چنین دسته ای وجود ندارد
                      </div>
                    ) : (
                      <div className="text-center text-sm text-gray-500 py-4">
                        دسته بندی موجود نیست
                      </div>
                    )}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Type Filter */}
        <div className="space-y-2">
          <Label htmlFor="type">نوع دوره</Label>
          <Select
            value={filters.type}
            onValueChange={(value) => handleFilterChange("type", value)}
          >
            <SelectTrigger id="type" className="w-full">
              <SelectValue placeholder="انتخاب نوع دوره" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">همه انواع</SelectItem>
              <SelectItem value="online">آنلاین</SelectItem>
              <SelectItem value="in_person">حضوری</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Status Filter */}
        <div className="space-y-2">
          <Label htmlFor="status">وضعیت دوره</Label>
          <Select
            value={filters.status}
            onValueChange={(value) => handleFilterChange("status", value)}
          >
            <SelectTrigger id="status" className="w-full">
              <SelectValue placeholder="انتخاب وضعیت" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">همه وضعیت ها</SelectItem>
              <SelectItem value="ongoing">در حال برگزاری</SelectItem>
              <SelectItem value="finished">تکمیل شده</SelectItem>
              <SelectItem value="upcoming">قریب الوقوع</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Level Filter */}
        <div className="space-y-2">
          <Label htmlFor="level">سطح دوره</Label>
          <Select
            value={filters.level}
            onValueChange={(value) => handleFilterChange("level", value)}
          >
            <SelectTrigger id="level" className="w-full">
              <SelectValue placeholder="انتخاب سطح" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">همه سطوح</SelectItem>
              <SelectItem value="beginner">مبتدی</SelectItem>
              <SelectItem value="intermediate">متوسط</SelectItem>
              <SelectItem value="advanced">پیشرفته</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
