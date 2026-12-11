"use client";

import { FavoritePost } from "@/lib/api/favorites";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { TrashIcon } from "@/icons";
import { useToggleFavorite } from "@/hooks/use-favorites";

interface UserFavoriteBlogCardProps {
  post: FavoritePost;
}

export function UserFavoriteBlogCard({ post }: UserFavoriteBlogCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const { mutate: toggleFavorite, isPending } = useToggleFavorite();

  const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    toggleFavorite({
      contentType: "post",
      objectId: post.id,
      currentIsFavorite: true,
    });
  };

  return (
    <Card className="overflow-hidden bg-white rounded-lg border border-accent">
      <CardContent className="p-2">
        <Link href={`/blogs/${post.id}/${post.slug}`}>
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Image */}
            <div className="relative w-full sm:w-32 aspect-square flex-shrink-0 mx-auto sm:mx-0">
              {post.image ? (
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-gray-400 text-xs text-center">
                    بدون تصویر
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col sm:flex-row sm:justify-between min-w-0 gap-4">
              {/* Title and Badge */}
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex flex-col gap-1">
                    <p className="font-medium p-2">{post.title}</p>
                    <p className="truncate w-[270px] max-w-max">
                      {post.sub_title}
                    </p>
                  </div>
                  <p className="text-sm p-2">
                    {formatDate(post.published_date)}
                  </p>
                </div>

                <Button
                  variant="outline-black"
                  className="flex items-center w-max justify-end mr-auto ml-2 rounded-xl h-10 text-xs tracking-[0.01px] hover:bg-neutral-50 hover:text-neutral-600"
                  onClick={handleRemove}
                  disabled={isPending}
                >
                  <TrashIcon color="currentColor" />
                  <span className="text-sm">حذف از لیست</span>
                </Button>
              </div>
            </div>
          </div>
        </Link>
      </CardContent>
    </Card>
  );
}
