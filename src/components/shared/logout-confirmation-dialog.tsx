"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { WarningAlertIcon } from "@/icons";
import { signOut } from "next-auth/react";

interface LogoutConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LogoutConfirmationDialog({
  isOpen,
  onClose,
}: LogoutConfirmationDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await signOut({ callbackUrl: "/" });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-right text-lg font-semibold text-gray-900">
            خروج از حساب کاربری
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center gap-2 py-4">
          <WarningAlertIcon width={64} height={64} />

          <p className="text-center text-gray-700 leading-relaxed">
            آیا مطمئنید می‌خواهید از حساب کاربری خود خارج شوید؟
          </p>
        </div>

        <div className="flex gap-3 justify-end">
          <Button
            variant="black"
            onClick={handleLogout}
            className="flex-1"
            disabled={isLoading}
          >
            {isLoading ? "در حال خروج..." : "خروج"}
          </Button>
          <Button
            variant="outline-black"
            onClick={onClose}
            className="flex-1 hover:bg-gray-100 hover:text-gray-900"
            disabled={isLoading}
          >
            انصراف
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
