"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useProvinces } from "@/hooks/use-provinces";
import { Province, PaginatedProvinceResponse } from "@/types/location";

interface ProvinceSelectProps {
  value?: string | { id: number; title: string };
  onValueChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  initialData?: PaginatedProvinceResponse;
}

export const ProvinceSelect: React.FC<ProvinceSelectProps> = ({
  value,
  onValueChange,
  disabled = false,
  placeholder = "انتخاب استان",
  initialData,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const {
    items: provinces,
    isLoading,
    ref,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useProvinces(initialData);

  // Filter provinces based on search query
  const filteredProvinces = useMemo(() => {
    if (!searchQuery.trim()) return provinces;

    return provinces.filter((province) =>
      province.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [provinces, searchQuery]);

  // Find the province by ID or title
  const selectedProvince = React.useMemo(() => {
    if (!value) return null;

    // If value is an object with id and title
    if (typeof value === "object" && value !== null && "id" in value) {
      return provinces.find((p) => p.id === value.id);
    }

    // If value is a number (ID), find by ID
    if (!isNaN(Number(value))) {
      return provinces.find((p) => p.id.toString() === value);
    }

    // If value is a string, try to find by ID first, then by title
    const provinceById = provinces.find((p) => p.id.toString() === value);
    if (provinceById) return provinceById;

    return provinces.find((p) => p.title === value);
  }, [value, provinces]);

  // If we have a value but the province is not found in the current list,
  // try to fetch more data to find it
  useEffect(() => {
    if (value && !selectedProvince && hasNextPage && !isFetchingNextPage) {
      // The selected province is not in the current list, try to fetch more
      fetchNextPage();
    }
  }, [value, selectedProvince, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setSearchQuery(""); // Clear search when closing
    }
  };

  return (
    <Select
      value={selectedProvince?.id.toString() || ""}
      onValueChange={onValueChange}
      disabled={disabled}
      open={isOpen}
      onOpenChange={handleOpenChange}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder={placeholder}>
          {selectedProvince?.title || ""}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {/* Search Input */}
        <div className="p-2">
          <Input
            placeholder="جستجو در استان‌ها..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="mb-2"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                // Select first filtered item on Enter
                if (filteredProvinces.length > 0) {
                  onValueChange(filteredProvinces[0].id.toString());
                  setIsOpen(false);
                  setSearchQuery("");
                }
              }
            }}
          />
        </div>

        {/* Filtered Provinces */}
        {filteredProvinces.length === 0 && searchQuery && (
          <SelectItem value="no-results" disabled>
            نتیجه‌ای یافت نشد
          </SelectItem>
        )}

        {filteredProvinces.map((province: Province) => (
          <SelectItem key={province.id} value={province.id.toString()}>
            {province.title}
          </SelectItem>
        ))}

        {/* Show loading indicator only if we're fetching more data and there's no search query */}
        {isFetchingNextPage && !searchQuery && (
          <SelectItem value="loading" disabled>
            در حال بارگذاری...
          </SelectItem>
        )}

        {/* Intersection observer for infinite scroll - only show when not searching */}
        {!searchQuery && <div ref={ref} className="h-1" />}
      </SelectContent>
    </Select>
  );
};
