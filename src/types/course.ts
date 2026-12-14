import { Author, Category } from './base'

export const courseTypeFa: Record<Course["type"], string> = {
  online: "آنلاین",
  in_person: "حضوری",
  offline: "آفلاین",
  hybrid: "ترکیبی",
}

export const courseStatusFa: Record<Course["status"], string> = {
  ongoing: "درحال برگزاری",
  finished: "برگزار شده",
  upcoming: "پیش‌نویس",
}

export interface Course {
  id: number
  title: string
  sub_title: string
  slug: string
  image: string | null
  type: "online" | "in_person" | "offline" | "hybrid"
  status: "upcoming" | "ongoing" | "finished"
  is_free: boolean
  price: number
  final_price: number
  has_discount: boolean
  is_watched: boolean | null
  is_favorite: boolean
  description_visible?: boolean
  total_time: number // Time in minutes
  total_chapters_count: number
  total_episodes_count: number
  duration_minutes?: number | null
  sessions_count?: number | null
  author: Author
  category: Category
}

export interface Episode {
  id: number
  title: string
  file: string | null
  file_format: string | null
  estimated_time: number // Time in minutes
  is_watched: boolean | null
  file_url?: string | null
  duration_seconds?: number | null
  is_downloadable?: boolean
  download_url?: string | null
}

export interface Chapter {
  id: number
  title: string
  priority: number
  episodes: Episode[]
  is_watched: boolean | null
  total_time: number // Time in minutes
}

export interface FAQ {
  id: number
  question: string
  answer: string
  priority: number
}

export interface CourseDetail {
  id: number
  title: string
  sub_title: string
  slug: string
  description: string
  rich_content: string
  description_visible?: boolean
  author: string
  category: string | null
  type: "online" | "in_person" | "offline" | "hybrid"
  status: "ongoing" | "finished" | "upcoming"
  level: "beginner" | "intermediate" | "advanced" | null
  image: string | null
  price: number
  is_free: boolean
  final_price: number
  has_discount: boolean
  is_watched: boolean | null
  chapters: Chapter[]
  total_time: number // Time in minutes
  total_chapters_count: number
  total_episodes_count: number
  has_access: boolean
  is_in_basket: boolean
  has_bought: boolean
  latest_watched_chapter: number | null
  latest_watched_episode: number | null
  faqs: FAQ[]
  progress: number
  accessing_users_count: number
  is_favorite: boolean
  prologue_text: string
  prologue_file: string
  prologue_file_name: string
  presenting_text: string
  presenting_url: string
  has_presenting?: boolean
  goals?: string
  syllabus?: string
  schedule_text?: string
  learning_paths?: LearningPathReference[]
}

export interface LearningPathReference {
  id: number
  name: string
  slug: string
}

export interface LearningPathCourse {
  id: number
  title: string
  slug: string
}

export interface LearningPath {
  id: number
  name: string
  slug: string
  description: string
  course_count: number
  courses: LearningPathCourse[]
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export type CourseListResponse = PaginatedResponse<Course>

export interface CourseFilters {
  // ** Category ID **
  category?: string
  // ** Type **
  type?: string
  // ** Status **
  status?: string
  // ** Level **
  level?: string
  // ** Ordering **
  ordering?: string
  // ** Search **
  search?: string
  // ** Page **
  page?: number
}
export interface CourseDetailPageNavigationItem {
  id: string
  label: string
  sectionId: string
  visible?: boolean
}
