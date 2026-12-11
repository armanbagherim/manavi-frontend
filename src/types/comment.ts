export enum CommentStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
}

export interface CommentDto {
  id: string
  content: string
  created_at: string
  status: CommentStatus
  user_full_name: string
  answer: string
  updated_at: string | null
  likes_count?: number
  is_liked?: boolean
  replies_count?: number
}

export interface CommentLikeResponse {
  likes_count: number
  is_liked: boolean
}

export interface CommentReply {
  id: number | string
  user_name: string
  content: string
  is_approved: boolean
  created_at: string
}