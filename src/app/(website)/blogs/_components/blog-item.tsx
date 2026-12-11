import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { Author, Category } from '@/types/base'
import { FavoriteToggle } from "@/components/shared"
import { Button } from '@/components/ui/button'

interface BlogItemProps {
  id?: string
  title: string
  description: string
  imageUrl?: string
  author?: Author
  createdAt?: string
  slug?: string
  isFavorite?: boolean
}

const BlogItem: React.FC<BlogItemProps> = ({
  id = "1",
  title,
  description,
  imageUrl,
  author,
  createdAt,
  slug,
  isFavorite = false,
}) => {
  // Format the creation date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  // Generate URL with ID and optional slug for SEO
  const generateBlogUrl = () => {
    if (slug) {
      return `/blogs/${id}/${slug}`
    }
    return `/blogs/${id}`
  }

  return (
    <div className="relative h-full">
      <Link href={generateBlogUrl()}>
        <Card className="flex flex-col w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-white pt-0 hover:shadow-sm transition-shadow duration-200 cursor-pointer">
          <CardContent className="p-2 h-full flex flex-col">
            {/* Favorite Toggle */}
            <div className="absolute top-3 left-4 z-10">
              <div onClick={(e) => e.preventDefault()}>
                <FavoriteToggle
                  contentType="post"
                  objectId={parseInt(id)}
                  isFavorite={isFavorite}
                  size="sm"
                  variant="icon"
                />
              </div>
            </div>

            {/* Image placeholder area */}
            <div className="h-32 sm:h-36 md:h-40 lg:h-[188.5px] w-full bg-gray-100 rounded-lg mb-2 sm:mb-3 flex items-center justify-center flex-shrink-0">
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={title}
                  className="w-full h-full object-cover rounded-lg"
                  width={400}
                  height={300}
                />
              ) : (
                <div className="text-gray-400 text-xs sm:text-sm">تصویر</div>
              )}
            </div>

            {/* Content area */}
            <div className="flex flex-col w-full space-y-2 sm:space-y-3 flex-1 justify-between">
              {/* Title */}
              <div className="p-2">
                <h3 className="font-bold text-[#1a1a1a] text-sm sm:text-base leading-normal text-right line-clamp-2 h-12">
                  {title}
                </h3>
              </div>

              {/* Description */}
              {/* <div className="px-2 flex-1">
                <p className="font-normal text-[#303030] text-xs sm:text-sm leading-normal text-right line-clamp-3">
                  {description}
                </p>
              </div> */}
              <Button variant="primary" className="w-full">
                <div className="flex items-center gap-2">
                  <span>مشاهده</span>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  )
}
export default BlogItem
