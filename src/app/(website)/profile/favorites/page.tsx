import { auth } from "@/auth";
import { redirect } from "next/navigation";
import React, { Suspense } from "react";
import { getFavorites } from "@/lib/api/favorites";
import { FavoritesTabs, FavoritesSkeleton } from "./_components";

export default async function FavoritePage() {
  const session = await auth();
  if (!session?.accessToken) {
    redirect("/login");
  }

  try {
    const favorites = await getFavorites(session.accessToken);

    return (
      <Suspense fallback={<FavoritesSkeleton />}>
        <FavoritesTabs favorites={favorites} />
      </Suspense>
    );
  } catch (error) {
    return (
      <div className="px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            خطا در بارگذاری علاقه‌مندی‌ها
          </h1>
          <p className="text-gray-600">لطفاً دوباره تلاش کنید</p>
        </div>
      </div>
    );
  }
}
