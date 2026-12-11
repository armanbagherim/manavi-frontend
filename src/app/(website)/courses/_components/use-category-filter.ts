import { useState, useMemo, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getCourseCategories } from "../data/courses";

export interface Category {
  id: string;
  name: string;
  checked: boolean;
  courses_count?: number;
}

export interface UseCategoryFilterProps {
  initialCategories?: Category[];
}

export interface UseCategoryFilterReturn {
  categories: Category[];
  filteredCategories: Category[];
  checkedCategories: string[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  toggleCategory: (categoryId: string) => void;
  selectAll: () => void;
  deselectAll: () => void;
  getSelectedCount: () => number;
  getFilteredCount: () => number;
  isLoading: boolean;
  error: string | null;
}

export const useCategoryFilter = ({
  initialCategories = [],
}: UseCategoryFilterProps = {}): UseCategoryFilterReturn => {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [checkedCategories, setCheckedCategories] = useState<string[]>([]);

  // React Query for fetching categories with caching
  const {
    data: categoriesData,
    isLoading,
    error: queryError,
  } = useQuery({
    queryKey: ["course-categories", searchQuery],
    queryFn: () => getCourseCategories(searchQuery || undefined),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
    refetchOnWindowFocus: false,
    retry: 2,
  });

  // Transform API response to Category interface
  const categories = useMemo(() => {
    if (!categoriesData?.results) return initialCategories;

    return categoriesData.results.map((cat) => ({
      id: cat.id.toString(),
      name: cat.title,
      checked: false,
      courses_count: cat.courses_count,
    }));
  }, [categoriesData, initialCategories]);

  // React Query for fetching selected categories
  const { data: selectedCategoriesData } = useQuery({
    queryKey: ["course-categories-selected", checkedCategories],
    queryFn: async () => {
      if (checkedCategories.length === 0) return [];

      const response = await getCourseCategories();
      return checkedCategories
        .map((id) => {
          const category = response.results.find(
            (cat) => cat.id.toString() === id
          );
          if (category) {
            return {
              id: category.id.toString(),
              name: category.title,
              checked: true,
              courses_count: category.courses_count,
            };
          }
          return null;
        })
        .filter(Boolean) as Category[];
    },
    enabled: checkedCategories.length > 0,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  // Combine regular categories with selected categories
  const allCategories = useMemo(() => {
    const regularCategories = categories || [];
    const selectedCategories = selectedCategoriesData || [];

    // Create a map of existing category IDs to avoid duplicates
    const existingIds = new Set(regularCategories.map((cat) => cat.id));

    // Add selected categories that aren't already in the regular list
    const uniqueSelectedCategories = selectedCategories.filter(
      (cat) => !existingIds.has(cat.id)
    );

    return [...uniqueSelectedCategories, ...regularCategories];
  }, [categories, selectedCategoriesData]);

  // Sync with URL parameters
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      const categoryIds = categoryParam.split(",").filter(Boolean);
      setCheckedCategories(categoryIds);
    } else {
      setCheckedCategories([]);
    }
  }, [searchParams]);

  // Filter categories based on search query and sort selected items to top
  const filteredCategories = useMemo(() => {
    const filtered = allCategories.filter((category) =>
      category.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Sort: selected items first, then alphabetically
    return filtered.sort((a, b) => {
      const aSelected = checkedCategories.includes(a.id);
      const bSelected = checkedCategories.includes(b.id);

      if (aSelected && !bSelected) return -1;
      if (!aSelected && bSelected) return 1;

      // If both have same selection status, sort alphabetically
      return a.name.localeCompare(b.name, "fa");
    });
  }, [allCategories, searchQuery, checkedCategories]);

  // Toggle category selection
  const toggleCategory = (categoryId: string) => {
    setCheckedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  // Select all visible categories
  const selectAll = () => {
    const visibleCategoryIds = filteredCategories.map((cat) => cat.id);
    setCheckedCategories((prev) => {
      const newChecked = [...prev];
      visibleCategoryIds.forEach((id) => {
        if (!newChecked.includes(id)) {
          newChecked.push(id);
        }
      });
      return newChecked;
    });
  };

  // Deselect all visible categories
  const deselectAll = () => {
    const visibleCategoryIds = filteredCategories.map((cat) => cat.id);
    setCheckedCategories((prev) =>
      prev.filter((id) => !visibleCategoryIds.includes(id))
    );
  };

  // Get count of selected categories
  const getSelectedCount = () => checkedCategories.length;

  // Get count of filtered categories
  const getFilteredCount = () => filteredCategories.length;

  // Transform error to string
  const error = queryError
    ? queryError instanceof Error
      ? queryError.message
      : "Failed to fetch categories"
    : null;

  return {
    categories: allCategories,
    filteredCategories,
    checkedCategories,
    searchQuery,
    setSearchQuery,
    toggleCategory,
    selectAll,
    deselectAll,
    getSelectedCount,
    getFilteredCount,
    isLoading,
    error,
  };
};
