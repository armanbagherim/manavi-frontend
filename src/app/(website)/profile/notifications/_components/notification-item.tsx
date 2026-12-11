"use client";

import React from "react";
import { NotificationMessage } from "../_data/notifications";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface NotificationItemProps {
  message: NotificationMessage;
  onMarkAsSeen: (messageId: number) => void;
  isMarkingAsSeen?: boolean;
}

export function NotificationItem({
  message,
  onMarkAsSeen,
  isMarkingAsSeen = false,
}: NotificationItemProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const persianDate = new Intl.DateTimeFormat("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date);

    return persianDate;
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!message.is_seen && !isMarkingAsSeen) {
      onMarkAsSeen(message.id);
    }
  };

  return (
    <Link
      href={
        message.event_type === 3
          ? `/courses/${JSON.parse(message.event_data).data}`
          : "#"
      }
    >
      <div
        className={cn(
          "px-4 py-7 border-b border-accent transition-all duration-200",
          !message.is_seen
            ? "bg-white cursor-default"
            : "bg-gray-50/80 cursor-pointer hover:bg-gray-100 relative",
          isMarkingAsSeen && "opacity-50 cursor-not-allowed",
          message.event_data && "cursor-pointer hover:bg-gray-50"
        )}
      >
        <div className="flex items-center justify-between gap-8">
          <h3 className="text-lg font-semibold text-gray-900">
            {message.title}
          </h3>
          {!message.is_seen && (
            <Button size={"sm"} onClick={handleClick}>
              خوانده شد
            </Button>
          )}
        </div>
        <p className="text-gray-700 leading-relaxed">{message.content}</p>
        <div className="flex justify-end items-center">
          <span className="text-sm text-gray-500 font-medium mr-auto">
            {formatDate(message.created_at)}
          </span>
        </div>
      </div>
    </Link>
  );
}
