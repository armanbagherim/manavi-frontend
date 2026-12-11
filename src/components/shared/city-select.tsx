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
import { useCities } from "@/hooks/use-cities";
import { City, PaginatedCityResponse } from "@/types/location";

interface CitySelectProps {
  value?: string | { id: number; title: string };
  onValueChange: (value: string) => void;
  provinceId: number | null;
  disabled?: boolean;
  placeholder?: string;
  initialData?: PaginatedCityResponse;
}

export const CitySelect: React.FC<CitySelectProps> = ({
  value,
  onValueChange,
  provinceId,
  disabled = false,
  placeholder = "انتخاب شهر",
  initialData,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const {
    items: cities,
    isLoading,
    ref,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useCities(provinceId, initialData);

  // Filter cities based on search query
  const filteredCities = useMemo(() => {
    if (!searchQuery.trim()) return cities;

    return cities.filter((city) =>
      city.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [cities, searchQuery]);

  // Find the city by ID or title
  const selectedCity = React.useMemo(() => {
    if (!value) return null;

    // If value is an object with id and title
    if (
      typeof value === "object" &&
      value !== null &&
      "id" in value &&
      "title" in value
    ) {
      return value as { id: number; title: string };
    }

    // If value is a number (ID), find by ID
    if (!isNaN(Number(value))) {
      return cities.find((c) => c.id.toString() === value);
    }

    // If value is a string, try to find by ID first, then by title
    const cityById = cities.find((c) => c.id.toString() === value);
    if (cityById) return cityById;

    return cities.find((c) => c.title === value);
  }, [value, cities]);

  // If we have a value but the city is not found in the current list,
  // try to fetch more data to find it
  useEffect(() => {
    if (
      value &&
      !selectedCity &&
      hasNextPage &&
      !isFetchingNextPage &&
      provinceId
    ) {
      // The selected city is not in the current list, try to fetch more
      fetchNextPage();
    }
  }, [
    value,
    selectedCity,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    provinceId,
  ]);

  // Clear city value if it's not valid for the current province
  React.useEffect(() => {
    if (value && cities.length > 0 && !selectedCity) {
      // The current city value is not valid for this province, clear it
      onValueChange("");
    }
  }, [value, cities, selectedCity, onValueChange]);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setSearchQuery(""); // Clear search when closing
    }
  };

  // Get the display value and ID for the select
  const displayValue = useMemo(() => {
    if (!selectedCity) return "";

    // If selectedCity is an object with id and title
    if (
      typeof selectedCity === "object" &&
      selectedCity !== null &&
      "id" in selectedCity &&
      "title" in selectedCity
    ) {
      return (selectedCity as { id: number; title: string }).id.toString();
    }

    // If selectedCity is a City object from the cities array
    if (
      typeof selectedCity === "object" &&
      selectedCity !== null &&
      "id" in selectedCity
    ) {
      return (selectedCity as City).id.toString();
    }

    return "";
  }, [selectedCity]);

  const displayTitle = useMemo(() => {
    if (!selectedCity) return "";

    // If selectedCity is an object with id and title
    if (
      typeof selectedCity === "object" &&
      selectedCity !== null &&
      "id" in selectedCity &&
      "title" in selectedCity
    ) {
      return (selectedCity as { id: number; title: string }).title;
    }

    // If selectedCity is a City object from the cities array
    if (
      typeof selectedCity === "object" &&
      selectedCity !== null &&
      "title" in selectedCity
    ) {
      return (selectedCity as City).title;
    }

    return "";
  }, [selectedCity]);

  return (
    <Select
      value={displayValue}
      onValueChange={onValueChange}
      disabled={disabled || !provinceId}
      open={isOpen}
      onOpenChange={handleOpenChange}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder={placeholder}>{displayTitle}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {/* Search Input */}
        <div className="p-2">
          <Input
            placeholder="جستجو در شهرها..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="mb-2"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                // Select first filtered item on Enter
                if (filteredCities.length > 0) {
                  onValueChange(filteredCities[0].id.toString());
                  setIsOpen(false);
                  setSearchQuery("");
                }
              }
            }}
          />
        </div>

        {/* Filtered Cities */}
        {filteredCities.length === 0 && searchQuery && (
          <SelectItem value="no-results" disabled>
            نتیجه‌ای یافت نشد
          </SelectItem>
        )}

        {filteredCities.map((city: City) => (
          <SelectItem key={city.id} value={city.id.toString()}>
            {city.title}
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
