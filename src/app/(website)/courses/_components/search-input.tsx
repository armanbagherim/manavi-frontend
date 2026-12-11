"use client";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import React from "react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder = "جستجو در دسته بندی",
  className = "",
}) => {
  return (
    <Input
      className={cn("", className)}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};
