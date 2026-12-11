"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  ArrowDownIcon,
  BagTickIcon,
  DocumentTextIcon,
  LogoutIcon,
  ProfileIcon,
  HeartCircleIcon,
  NotificationBingIcon,
} from "@/icons";
import Link from "next/link";
import { CalendarCheck, CreditCard, Heart } from "lucide-react";
import { usePathname } from "next/navigation";
import { toPersianDigits } from "@/components/ui/input";
import { useState } from "react";
import { LogoutConfirmationDialog } from "@/components/shared";
import { ProfileData } from "../../actions";

interface MenuItem {
  label: string;
  icon:
    | typeof LogoutIcon
    | typeof BagTickIcon
    | typeof DocumentTextIcon
    | typeof HeartCircleIcon
    | typeof NotificationBingIcon
    | typeof CreditCard
    | typeof Heart
    | typeof CalendarCheck;
  href?: string;
  action?: () => void;
}

interface UserMenuCardClientProps {
  user: ProfileData;
}

export const UserMenuCardClient = ({ user }: UserMenuCardClientProps) => {
  const pathname = usePathname();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const handleLogoutClick = () => {
    setShowLogoutDialog(true);
  };

  const menuItems: MenuItem[] = [
    {
      label: "دوره های من",
      icon: DocumentTextIcon,
      href: "/profile/my-courses",
    },
    {
      label: "رویدادها و همایش‌های من",
      icon: CalendarCheck,
      href: "/profile/events",
    },
    {
      label: "سفارشات",
      icon: BagTickIcon,
      href: "/profile/orders",
    },
    {
      label: "سوابق پرداخت",
      icon: CreditCard,
      href: "/profile/payments",
    },
    {
      label: "فعالیت‌های من",
      icon: HeartCircleIcon,
      href: "/profile/activity",
    },
    {
      label: "یادداشت‌های سپاسگزاری من",
      icon: Heart,
      href: "/profile/gratitude",
    },
    {
      label: "سوابق حضور در جلسات",
      icon: CalendarCheck,
      href: "/profile/attendance",
    },
    {
      label: "لیست علاقمندی ها",
      icon: HeartCircleIcon,
      href: "/profile/favorites",
    },
    {
      label: "اعلانات",
      icon: NotificationBingIcon,
      href: "/profile/notifications",
    },
    {
      label: "خروج از حساب کاربری",
      icon: LogoutIcon,
      action: handleLogoutClick,
    },
  ];

  const isActive = (href?: string) => {
    if (!href) return false;
    return pathname === href;
  };

  return (
    <>
      <Card className="w-full md:max-w-sm p-3 bg-white rounded-2xl border border-[#cccccc]">
        <CardHeader className="p-0">
          <Link href={"/profile"}>
            <div
              className={`p-4 rounded-sm ${
                isActive("/profile") ? "bg-[#ddfff6]" : "bg-none"
              }`}
            >
              <div className="flex items-center justify-between">
                <ProfileIcon className="size-7" />
                <div className="flex-1 text-right px-3">
                  <div className="font-medium text-neutral-800 mb-1">
                    {user?.full_name || "-"}
                  </div>
                  <div className="text-neutral-700">
                    {user?.phone_number
                      ? toPersianDigits("0" + user?.phone_number?.toString())
                      : ""}
                  </div>
                </div>

                <ArrowDownIcon className="size-8 rotate-90" />
              </div>
            </div>
          </Link>
        </CardHeader>

        <CardContent className="p-0 -mt-6">
          {menuItems.map((item, index) => (
            <div key={index}>
              {item.href ? (
                <Link href={item.href}>
                  <Button
                    variant="ghost"
                    className={`w-full cursor-pointer h-auto justify-between px-4 py-5 rounded-none hover:bg-gray-50 ${
                      isActive(item.href) ? "bg-[#ddfff6]" : ""
                    }`}
                  >
                    <div className="flex items-center">
                      <item.icon className="size-6 ml-2" color="#000" />

                      <span className="flex-1 text-right text-neutral-700 text-sm">
                        {item.label}
                      </span>
                    </div>
                    {item.label === "اعلانات" &&
                      user.unseen_messages_count > 0 && (
                        <Badge
                          variant="black"
                          className="size-6 rounded-full p-0 text-sm pt-[3px] flex items-center justify-center"
                        >
                          {user.unseen_messages_count > 99
                            ? "99+"
                            : user.unseen_messages_count}
                        </Badge>
                      )}
                  </Button>
                </Link>
              ) : (
                <Button
                  onClick={item.action}
                  variant="ghost"
                  className="w-full cursor-pointer h-auto justify-between px-4 py-6 rounded-none hover:bg-gray-50"
                >
                  <item.icon className="size-6 ml-2" color="#000" />
                  <span className="flex-1 text-right text-neutral-700 text-sm">
                    {item.label}
                  </span>
                </Button>
              )}
              {index < menuItems.length - 1 && (
                <Separator className="border-[#f3f3f3]" />
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      <LogoutConfirmationDialog
        isOpen={showLogoutDialog}
        onClose={() => setShowLogoutDialog(false)}
      />
    </>
  );
};
