import React from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { NotificationList } from "./_components";
import { getNotifications } from "./_data/notifications";

// Make this page dynamic
export const dynamic = "force-dynamic";

export default async function NotificationPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const initialData = await getNotifications();

  return (
    <div className="space-y-6">
      {/* Notification list */}
      <NotificationList initialData={initialData} />
    </div>
  );
}
