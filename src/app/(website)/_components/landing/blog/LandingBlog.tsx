"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselPagination,
} from "@/components/ui/carousel"
import type { BlogPost } from "@/types/blog"
import BlogItem from "@/app/(website)/blogs/_components/blog-item"
import routes from "@/constants/routes"
import { ChevronLeft } from "lucide-react"

type LandingBlogProps = {
  posts: BlogPost[]
  title?: string
  ctaText?: string
  className?: string
}

export default function LandingBlog({
  posts,
  title = "بلاگ",
  ctaText = "مشاهده همه",
  className,
}: LandingBlogProps) {
  if (!posts?.length) return null

  return (
    <section
      className={cn("container flex flex-col gap-6", className)}
      dir="rtl"
      data-aos="fade-up"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900">
          {title}
        </h2>

        <Button asChild variant="black" className="rounded-xl h-9 px-3 py-1.5 text-sm sm:h-10 sm:px-4 sm:py-2 sm:text-base">
          <Link href={routes.blogs?.list || "/blogs"}>
            <ChevronLeft className="ms-1" />
            {ctaText}
          </Link>
        </Button>
      </div>

      {/* Carousel */}
      <Carousel>
        <CarouselContent>
          {posts.map((post) => (
            <CarouselItem key={post.id} className="basis-full sm:basis-1/2 lg:basis-1/4">
              <BlogItem
                id={post.id.toString()}
                title={post.title}
                description={post.sub_title}
                imageUrl={post.image_url}
                author={post.author}
                createdAt={post.created_at}
                slug={post.slug}
                isFavorite={post.is_favorite}
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="hidden lg:block">
          <CarouselPrevious />
          <CarouselNext />
        </div>

        <CarouselPagination />
      </Carousel>
    </section >
  )
}


