export const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹"

export function toFaDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)])
}

export function formatCommentDate(value?: string | number | null): string {
  if (!value) return ""
  try {
    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(value))
  } catch {
    return ""
  }
}

export function getInitials(name?: string | null): string {
  const parts = (name || "")
    .replace(/[۰-۹]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (!parts.length) return "هم"
  if (parts.length === 1) return parts[0].slice(0, 2)
  return `${parts[0][0]}${parts[1][0]}`
}

const AVATAR_TONES = [
  "bg-primary/10 text-primary ring-primary/15",
  "bg-sky-50 text-sky-600 ring-sky-100",
  "bg-amber-50 text-amber-600 ring-amber-100",
  "bg-violet-50 text-violet-600 ring-violet-100",
  "bg-rose-50 text-rose-600 ring-rose-100",
]

export function getAvatarTone(name?: string | null): string {
  const seed = [...(name || "هم")].reduce(
    (total, char) => total + char.charCodeAt(0),
    0
  )
  return AVATAR_TONES[seed % AVATAR_TONES.length]
}
