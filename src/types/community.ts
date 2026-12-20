export type SessionType = "morning" | "evening" | "other"

export interface OnlineSession {
  id: number
  title: string
  session_type: SessionType
  description: string
  meeting_url: string
  schedule_day: number | null
  schedule_time: string | null
  capacity: number | null
  start_date: string | null
  end_date: string | null
  is_active: boolean
  registered_count: number
  is_full: boolean
  is_registered: boolean
  my_registration_status: "active" | "cancelled" | null
  created_at: string
}

export interface SessionRegistration {
  id: number
  session: number
  session_title: string
  session_type: SessionType
  schedule_day: number | null
  schedule_time: string | null
  status: "active" | "cancelled"
  created_at: string
}

export type GratitudeCategory =
  | "general"
  | "family"
  | "work"
  | "health"
  | "spiritual"
  | "other"

export type GratitudeReaction = "like" | "dislike" | "none"

export interface GratitudeReply {
  id: number
  user_name: string
  content: string
  is_approved: boolean
  created_at: string
}

export interface GratitudePost {
  id: number
  user_name: string
  text: string
  audio: string | null
  audio_url: string | null
  category: GratitudeCategory | null
  is_anonymous?: boolean
  likes_count: number
  dislikes_count: number
  reposts_count: number
  replies_count: number
  my_reaction: GratitudeReaction | null
  is_approved: boolean
  created_at: string
}

export interface GratitudeReactionResult {
  likes_count: number
  dislikes_count: number
  my_reaction: GratitudeReaction | null
  [key: string]: unknown
}

export interface GratitudeRepostResult {
  reposts_count: number
  reposted: boolean
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export type DonationStatus = "pending" | "successful" | "failed"

export interface Donation {
  id: number
  amount: string
  note: string
  status: DonationStatus
  transaction_reference: string | null
  campaign?: number | null
  created_at: string
}

export interface DonationCampaign {
  id: number
  name: string
  description: string
  target_amount: string | null
  raised_amount: string | null
  progress_percent: number | null
  image: string | null
  image_url?: string | null
  is_active: boolean
}

export interface EventPageHero {
  id: number
  title: string
  description: string
  image: string | null
  image_url: string | null
  is_visible: boolean
}

export type EventType = "online" | "in_person" | "hybrid"

export interface Event {
  id: number
  title: string
  description: string
  image: string | null
  image_url: string | null
  event_type: EventType
  event_date: string
  end_date: string | null
  online_url: string
  address: string
  capacity: number | null
  price: string
  is_active: boolean
  registered_count: number
  is_full: boolean
  is_free: boolean
  my_ticket_status: "pending" | "active" | "cancelled" | null
  seats_enabled?: boolean
  total_seats?: number | null
  available_seats?: number | null
  slug?: string
  created_at: string
}

export type TicketStatus = "pending" | "active" | "cancelled"

export interface EventTicket {
  id: number
  event: number
  event_title: string
  event_date: string
  event_price: string
  status: TicketStatus
  transaction_reference: string | null
  ticket_code?: string | null
  qr_image?: string | null
  seat_number?: number | null
  checked_in_at?: string | null
  is_checked_in?: boolean
  attendee_name?: string | null
  created_at: string
}

export interface PayResponse {
  msg: string
  status: number
  transaction: {
    id: number
    reference_id: string
    amount: string
    status: number
    [key: string]: unknown
  }
  terminal_url: string
  terminal_params: Record<string, unknown>
  terminal_method: string
}
