"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";
import { City, PaginatedCityResponse } from "@/types/location";
import { useCities } from "@/hooks/use-cities";
import { cn } from "@/lib/utils";

interface CitySelectDialogProps {
  value?: string;
  onValueChange: (city: { id: number; title: string }) => void;
  trigger: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  provinceId: number | null;
  initialData?: PaginatedCityResponse;
}

export function CitySelectDialog({
  value,
  onValueChange,
  trigger,
  open,
  onOpenChange,
  provinceId,
  initialData,
}: CitySelectDialogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const {
    items: cities,
    isLoading,
    ref,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useCities(provinceId, initialData);

  const handleOpenChange = (newOpen: boolean) => {
    setIsOpen(newOpen);
    onOpenChange?.(newOpen);
    if (!newOpen) {
      setSearchTerm(""); // Clear search when closing
    }
  };

  useEffect(() => {
    if (open !== undefined) {
      setIsOpen(open);
    }
  }, [open]);

  // Find the selected city
  const selectedCity = cities.find(
    (city) => city.id.toString() === value || city.title === value
  );

  // Clear search term when province changes
  useEffect(() => {
    setSearchTerm("");
  }, [provinceId]);

  // If we have a value but the city is not found in the current list,
  // try to fetch more data to find it
  useEffect(() => {
    if (
      value &&
      !selectedCity &&
      hasNextPage &&
      !isFetchingNextPage &&
      provinceId &&
      !isLoading // Only fetch more if we're not already loading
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
    isLoading,
  ]);

  const filteredCities = cities.filter((city) =>
    city.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCitySelect = (city: City) => {
    onValueChange(city);
    handleOpenChange(false);
    setSearchTerm("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>انتخاب شهر</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="جستجو در شهرها..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  // Select first filtered item on Enter
                  if (filteredCities.length > 0) {
                    handleCitySelect(filteredCities[0]);
                  }
                }
              }}
            />
          </div>

          <div className="max-h-60 overflow-y-auto space-y-1">
            {isLoading ? (
              <div className="text-center py-4 text-gray-500">
                در حال بارگذاری...
              </div>
            ) : !provinceId ? (
              <div className="text-center py-4 text-gray-500">
                ابتدا استان را انتخاب کنید
              </div>
            ) : filteredCities.length === 0 ? (
              <div className="text-center py-4 text-gray-500">
                {searchTerm ? "شهری یافت نشد" : "هیچ شهری موجود نیست"}
              </div>
            ) : (
              <>
                {filteredCities.map((city) => (
                  <Button
                    key={city.id}
                    variant="ghost"
                    className={cn(
                      "w-full justify-start h-auto p-3 text-right",
                      selectedCity?.id === city.id &&
                        "bg-primary/10 text-primary"
                    )}
                    onClick={() => handleCitySelect(city)}
                  >
                    {city.title}
                  </Button>
                ))}

                {/* Infinite scroll trigger */}
                {isFetchingNextPage && !searchTerm && (
                  <div className="text-center py-2 text-gray-500">
                    در حال بارگذاری...
                  </div>
                )}

                {/* Intersection observer for infinite scroll - only show when not searching */}
                {!searchTerm && <div ref={ref} className="h-1" />}
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
