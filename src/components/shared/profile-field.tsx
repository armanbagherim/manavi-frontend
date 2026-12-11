"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlusIcon, CheckIcon } from "lucide-react";
import { EditIcon } from "@/icons";
import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";
import { updateProfileField } from "@/app/(website)/actions";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import {
  validatePersianText,
  validatePostalCode,
  validateEmail,
} from "@/lib/utils";
import { ProvinceSelectDialog } from "./province-select-dialog";
import { CitySelectDialog } from "./city-select-dialog";

interface ProfileFieldProps {
  title: string;
  value?: string;
  field: string;
  fieldName: string;
  className?: string;
  editable?: boolean;
  provinceId?: number | null;
}

export function ProfileField({
  title,
  value,
  field,
  fieldName,
  className,
  editable = true,
  provinceId,
}: ProfileFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value || "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isCityDialogOpen, setIsCityDialogOpen] = useState(false);
  const [cityId, setCityId] = useState<number | null>(null);
  const [selectedProvinceId, setSelectedProvinceId] = useState<number | null>(
    null
  );
  const hasValue = Boolean(value?.trim());
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { update: updateSession } = useSession();

  const validateField = (value: string): boolean => {
    setValidationError(null);

    if (field === "full_name") {
      const validation = validatePersianText(value);
      if (!validation.isValid) {
        setValidationError(validation.error || "خطا در اعتبارسنجی");
        return false;
      }
    } else if (field === "postal_code") {
      const validation = validatePostalCode(value);
      if (!validation.isValid) {
        setValidationError(validation.error || "خطا در اعتبارسنجی");
        return false;
      }
    } else if (field === "email") {
      const validation = validateEmail(value);
      if (!validation.isValid) {
        setValidationError(validation.error || "خطا در اعتبارسنجی");
        return false;
      }
    } else if (field === "city") {
      // For city field, we don't need text validation since it's selected from dialog
      return true;
    }

    return true;
  };

  const handleEdit = () => {
    setIsEditing(true);
    // For province field, we need to handle the case where value might be the title
    // but we need to work with the full object structure
    if (field === "province") {
      // If we have a value, it should be the title from the province object
      setEditValue(value || "");
      // Initialize selectedProvinceId with the current province ID if available
      // This will be handled by the profile data structure
    } else if (field === "city") {
      setEditValue(value || "");
      // Initialize cityId with the current city ID if available
      // This will be handled by the profile data structure
    } else {
      setEditValue(value || "");
    }
    setValidationError(null);
  };

  const handleProvinceChange = (province: { id: number; title: string }) => {
    setEditValue(province.title);
    // Store the province ID for submission when user clicks check button
    setSelectedProvinceId(province.id);
  };

  const handleCityChange = (city: { id: number; title: string }) => {
    setEditValue(city.title);
    // Store the city ID for submission when user clicks check button
    setCityId(city.id);
  };

  const handleSubmit = async () => {
    // For province field, use the stored province ID
    if (field === "province") {
      if (!selectedProvinceId) {
        // No province selected, just close edit mode
        setIsEditing(false);
        setSelectedProvinceId(null);
        return;
      }

      setIsSubmitting(true);

      try {
        const result = await updateProfileField(
          field,
          selectedProvinceId,
          fieldName
        );

        if (result.success) {
          toast.success(result.message);
          setIsEditing(false);
          setValidationError(null);
          setSelectedProvinceId(null);
          setIsDialogOpen(false);
          // Small delay to ensure state is set before page revalidation
          setTimeout(() => {
            // The page will be revalidated by the server action
          }, 100);
        } else {
          toast.error(result.message);
          // Even on error, we should exit edit mode
          setIsEditing(false);
          setSelectedProvinceId(null);
          setIsDialogOpen(false);
        }
      } catch (error) {
        console.error("Error updating field:", error);
        toast.error(`خطا در بروزرسانی ${fieldName}`);
        // Even on error, we should exit edit mode
        setIsEditing(false);
        setSelectedProvinceId(null);
        setIsDialogOpen(false);
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // For city field, use the stored city ID
    if (field === "city") {
      if (!cityId) {
        // No city selected, just close edit mode
        setIsEditing(false);
        setCityId(null);
        return;
      }

      setIsSubmitting(true);

      try {
        const result = await updateProfileField(field, cityId, fieldName);

        if (result.success) {
          toast.success(result.message);
          setIsEditing(false);
          setValidationError(null);
          setCityId(null);
          setIsCityDialogOpen(false);
          // Small delay to ensure state is set before page revalidation
          setTimeout(() => {
            // The page will be revalidated by the server action
          }, 100);
        } else {
          toast.error(result.message);
          // Even on error, we should exit edit mode
          setIsEditing(false);
          setCityId(null);
          setIsCityDialogOpen(false);
        }
      } catch (error) {
        console.error("Error updating field:", error);
        toast.error(`خطا در بروزرسانی ${fieldName}`);
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // Validate the field before submitting
    if (!validateField(editValue)) {
      return;
    }

    // Check if the value has actually changed
    const originalValue = value || "";
    const trimmedEditValue = editValue.trim();

    if (trimmedEditValue === originalValue) {
      // No change, just close edit mode
      setIsEditing(false);
      return;
    }

    // Value has changed, call server action
    setIsSubmitting(true);

    try {
      const result = await updateProfileField(
        field,
        trimmedEditValue,
        fieldName
      );

      if (result.success) {
        toast.success(result.message);
        setIsEditing(false);
        setValidationError(null);
        setIsDialogOpen(false);
        setIsCityDialogOpen(false);

        // Update session with new profile data if available
        if (result.data) {
          if (field === "full_name") {
            await updateSession({
              user: {
                full_name: trimmedEditValue,
              },
            });
          }
        }

        // The page will be revalidated by the server action
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Error updating field:", error);
      toast.error(`خطا در بروزرسانی ${fieldName}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setEditValue(value || "");
    setIsEditing(false);
    setValidationError(null);
    setCityId(null);
    setSelectedProvinceId(null);
    setIsDialogOpen(false);
    setIsCityDialogOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  const handleBlur = (e: React.FocusEvent) => {
    // Don't cancel if clicking the submit button
    if (buttonRef.current?.contains(e.relatedTarget as Node)) {
      return;
    }

    // Don't cancel if the dialog is open (for province or city fields)
    if (
      (field === "province" && isDialogOpen) ||
      (field === "city" && isCityDialogOpen)
    ) {
      return;
    }

    // Don't cancel if not in editing mode
    if (!isEditing) {
      return;
    }

    // Small delay to ensure button click registers
    setTimeout(() => {
      if (!isSubmitting) {
        handleCancel();
      }
    }, 50);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value;

    // For postal code, only allow digits
    if (field === "postal_code") {
      newValue = newValue.replace(/\D/g, "");
      // Limit to 10 digits
      if (newValue.length > 10) {
        newValue = newValue.slice(0, 10);
      }
    }

    setEditValue(newValue);

    // Clear validation error when user starts typing
    if (validationError) {
      setValidationError(null);
    }
  };

  const handleProvinceInputClick = () => {
    if (field === "province" && isEditing) {
      setIsDialogOpen(true);
    }
  };

  const handleCityInputClick = () => {
    if (field === "city" && isEditing) {
      setIsCityDialogOpen(true);
    }
  };

  return (
    <div className="space-y-2">
      <div
        className={cn(
          "rounded-2xl p-3 flex items-center justify-between border transition-colors",
          validationError && "border-error-300",
          isEditing && !validationError && "border-info-300",
          !isEditing && !validationError && "border-accent",
          className
        )}
      >
        <div className="flex-1 flex flex-col justify-between min-h-[60px]">
          <div className="text-sm text-gray-500 font-light mb-1">{title}</div>

          <div className="flex-1 flex items-end">
            {isEditing ? (
              field === "province" ? (
                <ProvinceSelectDialog
                  value={editValue}
                  onValueChange={handleProvinceChange}
                  trigger={
                    <Input
                      value={editValue}
                      readOnly
                      onChange={() => {}} // Dummy onChange for readOnly input
                      onClick={handleProvinceInputClick}
                      onBlur={handleBlur}
                      className="flex-1 focus-visible:shadow-none focus-visible:ring-0 border-0 bg-transparent p-0 text-gray-700 font-semibold text-base h-auto min-h-0 cursor-pointer"
                      style={{
                        lineHeight: "1.5",
                        fontSize: "inherit",
                        fontFamily: "inherit",
                      }}
                      disabled={isSubmitting}
                    />
                  }
                  open={isDialogOpen}
                  onOpenChange={setIsDialogOpen}
                />
              ) : field === "city" ? (
                <CitySelectDialog
                  value={editValue}
                  onValueChange={handleCityChange}
                  provinceId={provinceId || null}
                  trigger={
                    <Input
                      value={editValue}
                      readOnly
                      onChange={() => {}} // Dummy onChange for readOnly input
                      onClick={handleCityInputClick}
                      onBlur={handleBlur}
                      className="flex-1 focus-visible:shadow-none focus-visible:ring-0 border-0 bg-transparent p-0 text-gray-700 font-semibold text-base h-auto min-h-0 cursor-pointer"
                      style={{
                        lineHeight: "1.5",
                        fontSize: "inherit",
                        fontFamily: "inherit",
                      }}
                      disabled={isSubmitting || !provinceId}
                    />
                  }
                  open={isCityDialogOpen}
                  onOpenChange={setIsCityDialogOpen}
                />
              ) : (
                <Input
                  value={editValue}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  onBlur={handleBlur}
                  className="flex-1 focus-visible:shadow-none focus-visible:ring-0 border-0 bg-transparent p-0 text-gray-700 font-semibold text-base h-auto min-h-0"
                  style={{
                    lineHeight: "1.5",
                    fontSize: "inherit",
                    fontFamily: "inherit",
                  }}
                  autoFocus
                  disabled={isSubmitting}
                />
              )
            ) : (
              <>
                {hasValue ? (
                  <div className="text-gray-700 font-semibold text-base leading-6">
                    {value}
                  </div>
                ) : (
                  <div className="text-gray-400 text-sm leading-6">
                    تنظیم نشده
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {editable && (
          <Button
            ref={buttonRef}
            variant="ghost"
            size="sm"
            onClick={isEditing ? handleSubmit : handleEdit}
            className="p-2 h-auto"
            disabled={
              isSubmitting ||
              Boolean(validationError) ||
              (isEditing && field === "city" && !cityId) ||
              (isEditing && field === "province" && !selectedProvinceId)
            }
          >
            {isEditing ? (
              <CheckIcon className="h-4 w-4" />
            ) : hasValue ? (
              <EditIcon className="h-4 w-4" />
            ) : (
              <PlusIcon className="h-4 w-4" />
            )}
          </Button>
        )}
      </div>

      {validationError && (
        <div className="text-error-500 text-sm px-1">{validationError}</div>
      )}
    </div>
  );
}
