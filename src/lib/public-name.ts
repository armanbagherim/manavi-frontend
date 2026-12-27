/** Public display only: never reveal a phone number/email used by an old API. */
export function publicName(value: unknown, fallback = "کاربر"): string {
  const name = typeof value === "string" ? value.trim() : ""
  const normalized = name.replace(/[۰-۹٠-٩]/g, digit =>
    String("۰۱۲۳۴۵۶۷۸۹".includes(digit) ? digit.charCodeAt(0) - 1776 : digit.charCodeAt(0) - 1632),
  )
  const phone = /(?:^|[^0-9])[0-9](?:[\s+()./\-\u200b-\u200f\u202a-\u202e]*[0-9]){6,}(?![0-9])/
  return !name || name.includes("@") || phone.test(normalized) ? fallback : name
}

export function safeGratitudePost<T extends { user_name: string; is_anonymous?: boolean }>(
  post: T,
): T {
  const alias = "display_name" in post ? publicName(post.display_name, "") : ""
  return {
    ...post,
    user_name: publicName(post.user_name, post.is_anonymous ? "کاربر ناشناس" : "کاربر"),
    ...("display_name" in post ? { display_name: post.is_anonymous ? alias : "" } : {}),
  }
}

export function safeGratitudeReply<T extends { user_name: string }>(reply: T): T {
  return { ...reply, user_name: publicName(reply.user_name) }
}

export function safeUserReview<T extends {author_name?: string | null; alias?: string | null}>(review: T): T {
  const alias = publicName(review.alias, "")
  return { ...review, alias: alias || null, author_name: publicName(review.author_name, alias || "کاربر") }
}
