import { Card } from '@/components/ui/card'
import { VideoPlayer } from "@/components/media"
import { BlogPostDetail } from "@/types/blog"
import React from "react"

interface BlogContentProps {
  blog: BlogPostDetail
}

export const BlogContent: React.FC<BlogContentProps> = ({ blog }) => {
  return (
    <Card className="p-4 lg:p-6 rounded-2xl text-right">
      {/* Main content */}
      <div className="text-base sm:text-lg leading-relaxed text-gray-800 break-words">
        <div dangerouslySetInnerHTML={{ __html: blog.description }} />
      </div>

      {/* Video if available */}
      {blog.video_url && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            ویدیو مرتبط
          </h3>
          <div className="aspect-video w-full">
            <VideoPlayer src={blog.video_url} title="ویدیو مرتبط" />
          </div>
        </div>
      )}
    </Card>
  )
}
