export interface RadioPost {
  id: number
  title: string
  summary: string
  content: string
  cover: string | null
  created_at: string
  audios: { id: number; title: string; audio_url: string | null }[]
}

export async function getRadioPosts(page: number) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_V1}/pages/radio-posts/?page=${page}`, { cache: "no-store" })
  if (!response.ok) throw new Error("خطا در دریافت نوشته‌های رادیو")
  const data = await response.json()
  return Array.isArray(data) ? { results: data as RadioPost[], next: null, previous: null } : data as { results: RadioPost[]; next: string | null; previous: string | null }
}

export async function getRadioPost(id: string): Promise<RadioPost | null> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_V1}/pages/radio-posts/${encodeURIComponent(id)}/`, { cache: "no-store" })
  if (response.status === 404) return null
  if (!response.ok) throw new Error("خطا در دریافت نوشته رادیو")
  return response.json()
}
