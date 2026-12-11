"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback, useEffect, useState, useRef } from "react";
import queryString from "query-string";
import { useTransition } from "react";
import { SearchIcon, SortIcon } from "@/icons";

const sortOptions = [
  { value: "default", label: "مرتب سازی" },
  { value: "title", label: "بر اساس عنوان (صعودی)" },
  { value: "-title", label: "بر اساس عنوان (نزولی)" },
  { value: "price", label: "بر اساس قیمت (صعودی)" },
  { value: "-price", label: "بر اساس قیمت (نزولی)" },
  { value: "created_at", label: "بر اساس تاریخ ایجاد (صعودی)" },
  { value: "-created_at", label: "بر اساس تاریخ ایجاد (نزولی)" },
  { value: "total_time", label: "بر اساس مدت زمان (صعودی)" },
  { value: "-total_time", label: "بر اساس مدت زمان (نزولی)" },
  { value: "total_chapters_time", label: "بر اساس زمان فصل‌ها (صعودی)" },
  { value: "-total_chapters_time", label: "بر اساس زمان فصل‌ها (نزولی)" },
  { value: "total_episodes_count", label: "بر اساس تعداد قسمت‌ها (صعودی)" },
  { value: "-total_episodes_count", label: "بر اساس تعداد قسمت‌ها (نزولی)" },
];

export default function CourseSearchSort() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  // Initialize state from URL params
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || ""
  );
  const [ordering, setOrdering] = useState(
    searchParams.get("ordering") || "default"
  );

  // Debounce search query
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  // Refs to track if we're updating the URL internally
  const isUpdatingSearchRef = useRef(false);
  const isUpdatingOrderingRef = useRef(false);

  // Track if user has interacted with search input
  const hasUserInteractedRef = useRef(false);

  // Update URL with debounced search
  const updateSearchURL = useCallback(
    (search: string) => {
      isUpdatingSearchRef.current = true;
      startTransition(() => {
        const current = queryString.parse(searchParams.toString());

        if (search.trim()) {
          current.search = search.trim();
        } else {
          delete current.search;
        }

        const query = queryString.stringify(current);
        const newURL = query ? `${pathname}?${query}` : pathname;
        router.push(newURL);

        // Reset the flag after a short delay to allow the URL to update
        setTimeout(() => {
          isUpdatingSearchRef.current = false;
        }, 100);
      });
    },
    [searchParams, router, pathname]
  );

  // Update URL with ordering
  const updateOrderingURL = useCallback(
    (newOrdering: string) => {
      isUpdatingOrderingRef.current = true;
      startTransition(() => {
        const current = queryString.parse(searchParams.toString());

        if (newOrdering && newOrdering !== "default") {
          current.ordering = newOrdering;
        } else {
          delete current.ordering;
        }

        const query = queryString.stringify(current);
        const newURL = query ? `${pathname}?${query}` : pathname;
        router.push(newURL);

        // Reset the flag after a short delay to allow the URL to update
        setTimeout(() => {
          isUpdatingOrderingRef.current = false;
        }, 100);
      });
    },
    [searchParams, router, pathname]
  );

  // Handle search input change
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    // Mark that user has interacted with the search input
    hasUserInteractedRef.current = true;
  };

  // Handle ordering change
  const handleOrderingChange = (value: string) => {
    setOrdering(value);
    updateOrderingURL(value);
  };

  // Debounce effect for search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Update URL when debounced search changes
  useEffect(() => {
    updateSearchURL(debouncedSearch);
  }, [debouncedSearch, updateSearchURL]);

  // Sync state with URL params when they change externally (not from internal updates)
  useEffect(() => {
    if (!isUpdatingSearchRef.current) {
      setSearchQuery(searchParams.get("search") || "");
    }
    if (!isUpdatingOrderingRef.current) {
      setOrdering(searchParams.get("ordering") || "default");
    }
  }, [searchParams]);

  // Get current sort option label
  const getCurrentSortLabel = () => {
    const currentOption = sortOptions.find(
      (option) => option.value === ordering
    );
    return currentOption?.label || "مرتب سازی";
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      {/* Search Input */}
      <div className="relative flex-1 md:max-w-md">
        <SearchIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-700 size-6" />
        <Input
          placeholder="جستجو در دوره ها"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pr-12"
        />
      </div>

      {/* Sort Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild className="text-black">
          <Button
            variant="ghost"
            className="w-max md:min-w-[110px] justify-end mr-auto md:justify-between"
            disabled={isPending}
          >
            {getCurrentSortLabel()}
            <SortIcon className="size-6" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          {sortOptions.map((option) => (
            <DropdownMenuItem
              key={option.value}
              onClick={() => handleOrderingChange(option.value)}
              className={ordering === option.value ? "bg-accent" : ""}
            >
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
