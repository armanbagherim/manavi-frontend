import type { TicketStatus } from "./community"

/** A registered attendee in the staff event report. */
export interface EventAttendee {
  id: number
  attendee_name: string
  user_name?: string
  ticket_code: string
  seat_number: number | null
  status: TicketStatus
  is_checked_in: boolean
  checked_in_at: string | null
  registered_at?: string
}

export interface CheckInSuccess {
  ok: true
  ticket_code: string
  attendee_name: string
  event_title: string
  checked_in_at: string
}

export interface CheckInFailure {
  ok: false
  detail?: string
  message?: string
  [key: string]: unknown
}

export type CheckInResponse = CheckInSuccess | CheckInFailure

/** Minimal shape of the native BarcodeDetector API (not in TS lib.dom yet). */
export interface DetectedBarcode {
  rawValue: string
  format: string
}

export interface BarcodeDetectorLike {
  detect(source: CanvasImageSource): Promise<DetectedBarcode[]>
}

export type BarcodeDetectorConstructor = new (options?: {
  formats?: string[]
}) => BarcodeDetectorLike
