import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import PostDetailsSection from "./_components/post-details-section"
import { BlogContent } from "./_components/blog-content"
import { BlogTags } from "./_components/blog-tags"
import { RelatedBlogs } from "./_components/related-blogs"
import { getBlogById } from "@/app/(website)/blogs/data/blogs"
import { notFound } from "next/navigation"
import { Metadata } from "next"
import CommentSection from '@/components/comment/CommentSection'

// Generate metadata for SEO with proper ISR caching
export async function generateMetadata({
  params,
}: {
  params: Promise<{ params: string[] }>
}): Promise<Metadata> {
  const { params: routeParams } = await params
  const blogId = routeParams[0] // First param is always the ID

  try {
    const blogData = await getBlogById(blogId)

    return {
      title: blogData.title,
      description: blogData.sub_title,
      openGraph: {
        title: blogData.title,
        description: blogData.sub_title,
        images: blogData.image_url ? [blogData.image_url] : [],
        type: "article",
        publishedTime: blogData.created_at,
        modifiedTime: blogData.updated_at,
        authors: [blogData.author.username],
      },
      twitter: {
        card: "summary_large_image",
        title: blogData.title,
        description: blogData.sub_title,
        images: blogData.image_url ? [blogData.image_url] : [],
      },
    }
  } catch (error) {
    console.error("Error generating metadata for blog:", blogId, error)
    return {
      title: "مقاله",
      description: "جزئیات مقاله",
    }
  }
}

// Main page component with ISR optimization
export default async function BlogPage({
  params,
}: {
  params: Promise<{ params: string[] }>
}) {
  const { params: routeParams } = await params
  const blogId = routeParams[0] // First param is always the ID

  let blogData
  try {
    // Fetch blog data using ID with ISR caching
    // This will be cached and revalidated every 5 minutes
    blogData = await getBlogById(blogId)
  } catch (error) {
    console.error("Failed to fetch blog detail:", error)

    // Handle specific error types for ISR
    if (error instanceof Error) {
      if (error.message === "Blog post not found") {
        notFound()
      }
      if (error.message.includes("Failed to fetch blog")) {
        // For ISR, we should still show a 404 for server errors during build time
        // but allow the page to be regenerated on the next request
        notFound()
      }
    }

    // For any other errors during ISR, show 404
    notFound()
  }

  // Validate that we have the required data for ISR
  if (!blogData || !blogData.id) {
    notFound()
  }

  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "مقالات", href: "/blogs" },
    { label: blogData.title, isActive: true },
  ]

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 min-h-[80vh]">
      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton useStoredPath={true} fallbackPath="/blogs" variant="link" />
      </div>

      <div className="flex flex-col gap-8">
        {/* Post Details */}
        <PostDetailsSection post={blogData} />

        {/* Blog Content */}
        <BlogContent blog={blogData} />

        <CommentSection objectId={blogId} contentType="post" subject={blogData.title} />

        {/* Blog Tags */}
        <BlogTags tags={blogData.tags} />

        {/* Related Blogs */}
        <section className="mt-12 sm:mt-16 lg:mt-20">
          <RelatedBlogs currentBlogId={blogId} />
        </section>
      </div>

    </main>
  )
}
