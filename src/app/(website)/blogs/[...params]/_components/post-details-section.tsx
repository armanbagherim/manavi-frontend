"use client"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { useState } from "react"
import { FavoriteToggle } from "@/components/shared/favorite-toggle"
import type { BlogPostDetail } from "@/types/blog"

interface PostDetailsSectionProps {
  post: BlogPostDetail
  id?: string
}

export default function PostDetailsSection({ post, id }: PostDetailsSectionProps) {
  const [imageError, setImageError] = useState(false)

  const formattedDate = (() => {
    try {
      return new Date(post.published_date || post.created_at).toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    } catch {
      return post.published_date || post.created_at
    }
  })()

  const readTime = (() => {
    const wordsPerMinute = 200
    const words = post.description.split(/\s+/).length
    const minutes = Math.ceil(words / wordsPerMinute)
    return `${minutes} دقیقه`
  })()

  return (
    <Card id={id} className='flex flex-col lg:flex-row gap-8 p-4 lg:p-6 rounded-2xl'>
      {/* Post Image */}
      <div className="w-full lg:w-1/2 lg:flex-shrink-0">
        <div className="relative w-full h-full aspect-[2/1] rounded-3xl flex items-center justify-center overflow-hidden bg-neutral-100">
          {post.image_url && !imageError ? (
            <Image
              src={post.image_url}
              alt={post.title}
              fill
              className="object-center"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm lg:text-base">
              تصویر مقاله موجود نیست
            </div>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between gap-6">
        {/* Title and favorite */}
        <div className="flex flex-row justify-between items-start gap-4">
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 flex-wrap text-[#1A1A1A]">

              {/* Read Time */}
              <span className="text-base sm:text-sm text-[#D2AC67] font-medium">
                {readTime}
              </span>

              {/* Separator */}
              <div className="w-px h-4 sm:h-5 bg-gray-300"></div>

              {/* Author */}
              <span className="text-base sm:text-sm text-primary font-medium">
                {post.author.first_name} {post.author.last_name}
              </span>


              {post.published_date && (
                <>
                  {/* Separator */}
                  <div className="w-px h-4 sm:h-5 bg-gray-300"></div>

                  {/* Read Time */}
                  <span className="text-xs sm:text-sm text-gray-600 font-medium">
                    {formattedDate}
                  </span>
                </>
              )}
            </div>
          </div>
          <FavoriteToggle
            contentType="post"
            objectId={post.id}
            isFavorite={post.is_favorite}
            variant="button"
            size="md"
            showText={true}
          />
        </div>

        {/* Second child: Product details/meta info */}
        <div className="flex items-center gap-2">
          {post.sub_title && (
            <p className="text-base sm:text-lg text-muted-foreground mb-4">
              {post.sub_title}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {post.description && (
            <div className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              <div
                className="overflow-hidden"
                style={{
                  lineHeight: "1.5",
                  position: "relative",
                }}
              >
                <div
                  dangerouslySetInnerHTML={{ __html: post.description }}
                  style={{
                    wordBreak: "break-word",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: "7",
                    WebkitBoxOrient: "vertical",
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </Card >
  )
}


