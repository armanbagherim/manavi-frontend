"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { useSession } from "next-auth/react";
import ProfileIcon from "@/icons/profile-icon";
import LogoutIcon from "@/icons/logout-icon";
import BagTickIcon from "@/icons/bag-tick-icon";
import DocumentTextIcon from "@/icons/document-text-icon";
import HeartCircleIcon from "@/icons/heart-circle-icon";
import NotificationBingIcon from "@/icons/notification-bing-icon";
import { cn } from "@/lib/utils";
import { ArrowDownIcon } from "@/icons";
import { toPersianDigits } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { LogoutConfirmationDialog } from "@/components/shared";
import { Badge } from "@/components/ui/badge";

export default function ProfileDropdown() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const handleLogoutClick = () => {
    setShowLogoutDialog(true);
    setIsOpen(false);
  };

  return (
    <>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "hidden md:flex h-10 items-center gap-2 rounded-xl border-secondary/30 bg-secondary-100 px-3 text-neutral-800 hover:bg-secondary-200"
            )}
          >
            <ProfileIcon color="#000" className="size-5" />

            <ArrowDownIcon color="#000" className="size-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="start"
          className="w-72 mt-2 p-0 bg-white  rounded-2xl"
        >
          <Link href="/profile" className="group">
            {/* User Info Section */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 order-2">
                  <ProfileIcon
                    width={30}
                    height={30}
                    className="group-hover:scale-95"
                  />
                </div>
                <div className="flex-1 min-w-0 order-1">
                  <div className="flex items-center justify-between">
                    <ArrowDownIcon className="size-6 rotate-90 text-gray-400 group-hover:translate-x-1" />

                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-medium text-gray-900 truncate text-end">
                        {session?.user.full_name || "-"}
                      </p>
                      <p className="text-sm font-medium text-gray-500 truncate text-end">
                        {toPersianDigits("0" + session?.user.phone_number)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>

          {/* Navigation Items */}
          <div className="py-1">
            <DropdownMenuItem asChild className="px-4 py-3 hover:bg-gray-50">
              <Link href="/profile/my-courses" onClick={() => setIsOpen(false)}>
                <div className="flex items-center gap-3 w-full justify-end">
                  <span className="text-sm text-gray-700">دوره‌های من</span>
                  <DocumentTextIcon width={23} height={23} />
                </div>
              </Link>
            </DropdownMenuItem>

            <Separator />

            <DropdownMenuItem asChild className="px-4 py-3 hover:bg-gray-50">
              <Link href="/profile/orders" onClick={() => setIsOpen(false)}>
                <div className="flex items-center gap-3 w-full justify-end">
                  <span className="text-sm text-gray-700">سفارشات</span>
                  <BagTickIcon width={23} height={23} />
                </div>
              </Link>
            </DropdownMenuItem>

            <Separator />

            <DropdownMenuItem asChild className="px-4 py-3 hover:bg-gray-50">
              <Link href="/profile/favorites" onClick={() => setIsOpen(false)}>
                <div className="flex items-center gap-3 w-full justify-end">
                  <span className="text-sm text-gray-700">
                    لیست علاقمندی ها
                  </span>
                  <HeartCircleIcon width={23} height={23} />
                </div>
              </Link>
            </DropdownMenuItem>

            <Separator />

            <DropdownMenuItem asChild className="px-4 py-3 hover:bg-gray-50">
              <Link
                href="/profile/notifications"
                onClick={() => setIsOpen(false)}
              >
                <div className="flex items-center gap-3 w-full justify-end">
                  <span className="text-sm text-gray-700">اعلانات</span>
                  <NotificationBingIcon width={23} height={23} />
                  {session?.user?.unseen_messages_count > 0 && (
                    <Badge
                      variant="black"
                      className="size-5 rounded-full p-0 text-xs flex items-center justify-center"
                    >
                      {session?.user?.unseen_messages_count > 99
                        ? "99+"
                        : session?.user?.unseen_messages_count}
                    </Badge>
                  )}
                </div>
              </Link>
            </DropdownMenuItem>
          </div>

          {/* Logout Section */}
          <DropdownMenuSeparator className="bg-gray-100 my-0" />
          <div className="py-2">
            <DropdownMenuItem onClick={handleLogoutClick} className="px-4 py-3">
              <div className="flex items-center gap-3 w-full justify-end hover:text-error-200">
                <span className="text-sm text-gray-700">
                  خروج از حساب کاربری
                </span>
                <LogoutIcon width={26} height={26} />
              </div>
            </DropdownMenuItem>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      <LogoutConfirmationDialog
        isOpen={showLogoutDialog}
        onClose={() => setShowLogoutDialog(false)}
      />
    </>
  );
}
