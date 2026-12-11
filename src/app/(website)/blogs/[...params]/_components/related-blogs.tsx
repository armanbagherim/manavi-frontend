"use client"

import React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { BlogPost } from "@/types/blog"
import { LoadingState } from "@/components/shared"
import { useSession } from "next-auth/react"
import { getSessionId } from "@/lib/client-cookies"
import BlogItem from "@/app/(website)/blogs/_components/blog-item"

interface RelatedBlogsProps {
  currentBlogId: string
}

export const RelatedBlogs: React.FC<RelatedBlogsProps> = ({
  currentBlogId,
}) => {
  const { data: session } = useSession()
  const [relatedBlogs, setRelatedBlogs] = React.useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = React.useState(true)

  // Fetch related blogs directly without caching
  React.useEffect(() => {
    const fetchRelatedBlogs = async () => {
      try {
        setIsLoading(true)

        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        }

        // Add Authorization header if user is authenticated
        if (session?.accessToken) {
          headers.Authorization = `Bearer ${session.accessToken}`
        }

        // Add session ID if available
        const sessionId = getSessionId()
        if (sessionId) {
          headers["x-session-id"] = sessionId
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_V1}/blog/related/${currentBlogId}/?page=1`,
          { headers }
        )

        if (!response.ok) {
          throw new Error("Failed to fetch related blogs")
        }

        const data = await response.json()
        // Take only the first 4 items
        setRelatedBlogs(data.results.slice(0, 4))
      } catch (error) {
        console.error("Error fetching related blogs:", error)
        setRelatedBlogs([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchRelatedBlogs()
  }, [currentBlogId, session?.accessToken])

  // Loading state
  if (isLoading) {
    return (
      <div className="w-full">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 mb-8">
          مقالات مشابه
        </h2>
        <LoadingState
          skeletonCount={4}
          skeletonComponent={<BlogItemSkeleton />}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        />
      </div>
    )
  }

  // Don't show if no related blogs
  if (relatedBlogs.length === 0) {
    return null
  }

  return (
    <div className="w-full">
      {/* Section Header */}
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 mb-8">
        مقالات مشابه
      </h2>

      {/* Carousel Container */}
      <div className="w-full">
        {/* Desktop Carousel */}
        <div className="hidden lg:block">
          <Carousel
            opts={{
              align: "start",
              loop: false,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 pb-4">
              {relatedBlogs.slice(0, 4).map((blog) => (
                <CarouselItem
                  key={blog.id}
                  className="pl-4 basis-1/2 xl:basis-1/4"
                >
                  <BlogItem
                    id={String(blog.id)}
                    title={blog.title}
                    description={blog.sub_title}
                    imageUrl={blog.image_url}
                    author={blog.author}
                    createdAt={blog.created_at}
                    slug={blog.slug}
                    isFavorite={blog.is_favorite}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Mobile/Tablet Grid Fallback */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          {relatedBlogs.slice(0, 4).map((blog) => (
            <BlogItem
              key={blog.id}
              id={String(blog.id)}
              title={blog.title}
              description={blog.sub_title}
              imageUrl={blog.image_url}
              author={blog.author}
              createdAt={blog.created_at}
              slug={blog.slug}
              isFavorite={blog.is_favorite}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// Blog item skeleton component
const BlogItemSkeleton = () => (
  <div className="flex flex-col w-full rounded-lg sm:rounded-xl overflow-hidden bg-white pt-0 pb-4 shadow-sm animate-pulse">
    <div className="p-2 sm:p-3">
      {/* Image skeleton */}
      <div className="h-32 sm:h-36 md:h-40 lg:h-[188.5px] w-full bg-gray-200 rounded-lg mb-2 sm:mb-3" />

      {/* Content skeleton */}
      <div className="flex flex-col w-full space-y-2 sm:space-y-3">
        <div className="p-2">
          <div className="h-4 bg-gray-200 rounded mb-2" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
        </div>
        <div className="px-2">
          <div className="h-3 bg-gray-200 rounded mb-1" />
          <div className="h-3 bg-gray-200 rounded mb-1" />
          <div className="h-3 bg-gray-200 rounded w-2/3" />
        </div>
      </div>
    </div>
  </div>
)
