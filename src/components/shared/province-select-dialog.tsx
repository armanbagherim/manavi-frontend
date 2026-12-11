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
import { Province, PaginatedProvinceResponse } from "@/types/location";
import { useProvinces } from "@/hooks/use-provinces";
import { cn } from "@/lib/utils";

interface ProvinceSelectDialogProps {
  value?: string;
  onValueChange: (province: { id: number; title: string }) => void;
  trigger: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  initialData?: PaginatedProvinceResponse;
}

export function ProvinceSelectDialog({
  value,
  onValueChange,
  trigger,
  open,
  onOpenChange,
  initialData,
}: ProvinceSelectDialogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const {
    items: provinces,
    isLoading,
    ref,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useProvinces(initialData);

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

  // Find the selected province
  const selectedProvince = provinces.find(
    (province) => province.id.toString() === value || province.title === value
  );

  // If we have a value but the province is not found in the current list,
  // try to fetch more data to find it
  useEffect(() => {
    if (value && !selectedProvince && hasNextPage && !isFetchingNextPage) {
      // The selected province is not in the current list, try to fetch more
      fetchNextPage();
    }
  }, [value, selectedProvince, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const filteredProvinces = provinces.filter((province) =>
    province.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleProvinceSelect = (province: Province) => {
    onValueChange(province);
    handleOpenChange(false);
    setSearchTerm("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>انتخاب استان</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="جستجو در استان‌ها..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  // Select first filtered item on Enter
                  if (filteredProvinces.length > 0) {
                    handleProvinceSelect(filteredProvinces[0]);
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
            ) : filteredProvinces.length === 0 ? (
              <div className="text-center py-4 text-gray-500">
                {searchTerm ? "استانی یافت نشد" : "هیچ استانی موجود نیست"}
              </div>
            ) : (
              <>
                {filteredProvinces.map((province) => (
                  <Button
                    key={province.id}
                    variant="ghost"
                    className={cn(
                      "w-full justify-start h-auto p-3 text-right",
                      selectedProvince?.id === province.id &&
                        "bg-primary/10 text-primary"
                    )}
                    onClick={() => handleProvinceSelect(province)}
                  >
                    {province.title}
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
