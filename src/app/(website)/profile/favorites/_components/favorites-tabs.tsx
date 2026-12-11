"use client";

import { FavoritesResponse } from "@/lib/api/favorites";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  UserFavoriteCourseCard,
  UserFavoriteProductCard,
  UserFavoriteBlogCard,
} from "./";
import { EmptyState } from "@/components/shared";
import { HeartIcon } from "@/icons";
import { useEffect, useState } from "react";

interface FavoritesTabsProps {
  favorites: FavoritesResponse;
}

export function FavoritesTabs({ favorites }: FavoritesTabsProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <Tabs defaultValue="courses" className="w-full py-2" dir="rtl">
      <TabsList className="w-full border-b border-gray-200 bg-transparent">
        <TabsTrigger value="courses">دوره‌ها</TabsTrigger>
        <TabsTrigger value="products">محصولات</TabsTrigger>
        <TabsTrigger value="blogs">مقالات</TabsTrigger>
      </TabsList>

      <TabsContent value="courses" className="space-y-4">
        {favorites.course && favorites.course.length > 0 ? (
          <div className="grid gap-4">
            {favorites.course.map((course) => (
              <UserFavoriteCourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="هیچ دوره‌ای در علاقه‌مندی‌ها ندارید"
            description="دوره‌های مورد علاقه خود را اینجا مشاهده کنید"
            icon={<HeartIcon className="w-8 h-8 text-gray-400" />}
          />
        )}
      </TabsContent>

      <TabsContent value="products" className="space-y-4">
        {favorites.product && favorites.product.length > 0 ? (
          <div className="grid gap-4">
            {favorites.product.map((product) => (
              <UserFavoriteProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="هیچ محصولی در علاقه‌مندی‌ها ندارید"
            description="محصولات مورد علاقه خود را اینجا مشاهده کنید"
            icon={<HeartIcon className="w-8 h-8 text-gray-400" />}
          />
        )}
      </TabsContent>

      <TabsContent value="blogs" className="space-y-4">
        {favorites.post && favorites.post.length > 0 ? (
          <div className="grid gap-4">
            {favorites.post.map((post) => (
              <UserFavoriteBlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="هیچ مقاله‌ای در علاقه‌مندی‌ها ندارید"
            description="مقالات مورد علاقه خود را اینجا مشاهده کنید"
            icon={<HeartIcon className="w-8 h-8 text-gray-400" />}
          />
        )}
      </TabsContent>
    </Tabs>
  );
}
