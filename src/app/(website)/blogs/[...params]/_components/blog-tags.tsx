import { Badge } from "@/components/ui/badge"
import { Card } from '@/components/ui/card'
import { Tag } from "@/types/blog"

interface BlogTagsProps {
  tags: Tag[]
}

export function BlogTags({ tags }: BlogTagsProps) {
  if (!tags || tags.length === 0) {
    return null
  }

  return (
    <Card className="p-4 lg:p-6 rounded-2xl">
      <div className="space-y-4">
        <h2 className="text-2xl lg:text-2xl font-bold text-neutral-900">برچسب ها</h2>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge
              key={tag.id}
              variant="secondary"
              className="bg-gray-100 text-gray-700 hover:bg-gray-200"
            >
              {tag.title}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  )
}
