import { Author, Category } from './base'

export interface Tag {
  id: number
  title: string
  slug: string
}
export interface BlogPost {
  id: number
  title: string
  sub_title: string
  slug: string
  image_url: string
  author: Author
  created_at: string
  published_date: string
  is_favorite: boolean
}

export interface BlogPostDetail extends BlogPost {
  description: string
  category: Category
  tags: Tag[]
  video_url?: string
  updated_at: string
  is_favorite: boolean
}

export type BlogListResponse =
  import("@/hooks/use-infinite-fetch").PaginatedResponse<BlogPost>

export interface BlogFilters {
  category?: string
  author?: string
  ordering?: string
  search?: string
  page?: number
}
