import type { OnlineSession } from "@/types/community"

const WEEK_DAYS = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"]

const SESSION_TYPE_LABELS: Record<string, string> = {
  morning: "صبحگاهی",
  evening: "عصری",
  other: "سایر",
}

function formatTime(time: string | null) {
  if (!time) return ""
  return time.slice(0, 5)
}

export function sessionScheduleLabel(session: OnlineSession) {
  const parts: string[] = []
  if (session.schedule_day !== null && session.schedule_day !== undefined) {
    parts.push(WEEK_DAYS[session.schedule_day])
  }
  if (session.schedule_time) {
    parts.push(formatTime(session.schedule_time))
  }
  return parts.join(" - ")
}

export function sessionTypeLabel(type: string) {
  return SESSION_TYPE_LABELS[type] || type
}
