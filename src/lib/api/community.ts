import { getSessionId } from "@/lib/client-cookies"
import { publicName, safeGratitudePost, safeGratitudeReply, safeUserReview } from "@/lib/public-name"
import type {
  Donation,
  DonationCampaign,
  Event,
  EventPageHero,
  EventTicket,
  GratitudeCategory,
  GratitudePost,
  GratitudeReaction,
  GratitudeReactionResult,
  GratitudeRepostResult,
  GratitudeReply,
  OnlineSession,
  PaginatedResponse,
  PayResponse,
  SessionRegistration,
} from "@/types/community"
import type {
  UserReviewDetail,
  UserReviewSubmitResponse,
} from "@/types/user-review"
import type { CheckInResponse, EventAttendee } from "@/types/events"

const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!

function buildHeaders(accessToken?: string, isFormData = false) {
  const headers: Record<string, string> = {}
  if (!isFormData) {
    headers["Content-Type"] = "application/json"
  }
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`
  }
  const sessionId = getSessionId()
  if (sessionId) {
    headers["x-session-id"] = sessionId
  }
  return headers
}

async function unwrapList<T>(response: Response): Promise<T[]> {
  const data = await response.json()
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.results)) return data.results
  return []
}

async function handleError(response: Response, fallback: string): Promise<never> {
  let message = fallback
  try {
    const data = await response.json()
    if (data?.error) message = data.error
    else if (data?.detail) message = data.detail
    else if (data?.message) message = data.message
    else if (typeof data === "object") {
      const firstKey = Object.keys(data)[0]
      const first = data[firstKey]
      if (Array.isArray(first) && first.length) message = first[0]
    }
  } catch {
    // ignore parse errors
  }
  const translations: Record<string, string> = {
    "You already have a ticket for this event": "شما قبلاً برای این رویداد ثبت‌نام کرده‌اید.",
    "You already have a ticket for this event.": "شما قبلاً برای این رویداد ثبت‌نام کرده‌اید.",
  }
  throw new Error(translations[message] || (/[؀-ۿ]/.test(message) ? message : fallback))
}

// ---------- Sessions ----------

export async function fetchSessions(
  accessToken?: string,
  sessionType?: string
): Promise<OnlineSession[]> {
  const params = new URLSearchParams()
  if (sessionType) params.set("session_type", sessionType)
  const url = `${BASE_URL}/community/sessions/${params.toString() ? `?${params}` : ""}`
  const response = await fetch(url, {
    headers: buildHeaders(accessToken),
    cache: "no-store",
  });
  if (!response.ok) await handleError(response, "خطا در بارگذاری جلسات");
  return unwrapList<OnlineSession>(response);
}

export async function registerSession(
  sessionId: number,
  accessToken: string
): Promise<SessionRegistration> {
  const response = await fetch(
    `${BASE_URL}/community/sessions/${sessionId}/register/`,
    { method: "POST", headers: buildHeaders(accessToken) }
  );
  if (!response.ok) await handleError(response, "خطا در ثبت‌نام جلسه");
  return response.json();
}

export async function cancelSessionRegistration(
  sessionId: number,
  accessToken: string
): Promise<void> {
  const response = await fetch(
    `${BASE_URL}/community/sessions/${sessionId}/register/`,
    { method: "DELETE", headers: buildHeaders(accessToken) }
  );
  if (!response.ok) await handleError(response, "خطا در لغو ثبت‌نام");
}

export async function fetchMySessions(
  accessToken: string
): Promise<SessionRegistration[]> {
  const response = await fetch(`${BASE_URL}/community/sessions/my/`, {
    headers: buildHeaders(accessToken),
    cache: "no-store",
  });
  if (!response.ok) await handleError(response, "خطا در بارگذاری جلسات من");
  return unwrapList<SessionRegistration>(response);
}

// ---------- Gratitude Wall ----------

export interface GratitudePostsPageParams {
  category?: GratitudeCategory | "all"
  limit?: number
  offset?: number
}

export async function fetchGratitudePostsPage(
  params: GratitudePostsPageParams = {},
  accessToken?: string
): Promise<PaginatedResponse<GratitudePost>> {
  const query = new URLSearchParams()
  if (params.category && params.category !== "all") {
    query.set("category", params.category)
  }
  if (params.limit != null) query.set("limit", String(params.limit))
  if (params.offset != null) query.set("offset", String(params.offset))
  const suffix = query.toString()
  const response = await fetch(
    `${BASE_URL}/community/gratitude-wall/${suffix ? `?${suffix}` : ""}`,
    {
      headers: buildHeaders(accessToken),
      cache: "no-store",
    }
  )
  if (!response.ok) await handleError(response, "خطا در بارگذاری دیوار شکرگزاری")
  const data = await response.json()
  if (Array.isArray(data)) {
    return { count: data.length, next: null, previous: null, results: (data as GratitudePost[]).map(safeGratitudePost) }
  }
  const results = Array.isArray(data?.results) ? (data.results as GratitudePost[]).map(safeGratitudePost) : []
  return {
    count: typeof data?.count === "number" ? data.count : results.length,
    next: data?.next ?? null,
    previous: data?.previous ?? null,
    results,
  }
}

export async function fetchGratitudePosts(): Promise<GratitudePost[]> {
  const page = await fetchGratitudePostsPage()
  return page.results
}

export interface CreateGratitudePostData {
  text?: string
  audio?: File | null
  is_anonymous?: boolean
  display_name?: string
  category?: GratitudeCategory
}

export async function createGratitudePost(
  data: CreateGratitudePostData,
  accessToken: string
): Promise<void> {
  const formData = new FormData()
  if (data.text) formData.append("text", data.text)
  if (data.audio) formData.append("audio", data.audio)
  if (data.is_anonymous) formData.append("is_anonymous", "true")
  const alias = publicName(data.display_name, "")
  if (data.is_anonymous && alias) formData.append("display_name", alias)
  if (data.category) formData.append("category", data.category)

  const response = await fetch(`${BASE_URL}/community/gratitude-wall/create/`, {
    method: "POST",
    headers: buildHeaders(accessToken, true),
    body: formData,
  });
  if (!response.ok) await handleError(response, "خطا در ارسال پیام");
}

export async function reactToGratitudePost(
  postId: number,
  reaction: GratitudeReaction,
  accessToken: string
): Promise<GratitudeReactionResult> {
  const response = await fetch(
    `${BASE_URL}/community/gratitude-wall/${postId}/react/`,
    {
      method: "POST",
      headers: buildHeaders(accessToken),
      body: JSON.stringify({ reaction }),
    }
  )
  if (!response.ok) await handleError(response, "خطا در ثبت واکنش")
  return response.json()
}

export async function repostGratitudePost(
  postId: number,
  accessToken: string
): Promise<GratitudeRepostResult> {
  const response = await fetch(
    `${BASE_URL}/community/gratitude-wall/${postId}/repost/`,
    { method: "POST", headers: buildHeaders(accessToken) }
  )
  if (!response.ok) await handleError(response, "خطا در بازنشر پیام")
  return response.json()
}

export async function fetchGratitudeReplies(
  postId: number,
  accessToken?: string
): Promise<GratitudeReply[]> {
  const response = await fetch(
    `${BASE_URL}/community/gratitude-wall/${postId}/replies/`,
    {
      headers: buildHeaders(accessToken),
      cache: "no-store",
    }
  )
  if (!response.ok) await handleError(response, "خطا در بارگذاری پاسخ‌ها")
  return (await unwrapList<GratitudeReply>(response)).map(safeGratitudeReply)
}

export async function createGratitudeReply(
  postId: number,
  content: string,
  accessToken: string
): Promise<GratitudeReply> {
  const response = await fetch(
    `${BASE_URL}/community/gratitude-wall/${postId}/replies/`,
    {
      method: "POST",
      headers: buildHeaders(accessToken),
      body: JSON.stringify({ content }),
    }
  )
  if (!response.ok) await handleError(response, "خطا در ارسال پاسخ")
  return safeGratitudeReply(await response.json() as GratitudeReply)
}

// ---------- User Reviews ----------

export interface SubmitUserReviewData {
  title: string
  description: string
  alias?: string
  image?: File | null
  video?: File | null
  voice?: File | null
}

export async function submitUserReview(
  data: SubmitUserReviewData,
  accessToken: string
): Promise<UserReviewSubmitResponse> {
  const formData = new FormData()
  formData.append("title", data.title)
  formData.append("description", data.description)
  const alias = publicName(data.alias, "")
  if (alias) formData.append("alias", alias)
  if (data.image) formData.append("image", data.image)
  if (data.video) formData.append("video", data.video)
  if (data.voice) formData.append("voice", data.voice)

  const response = await fetch(`${BASE_URL}/pages/user-reviews/submit/`, {
    method: "POST",
    headers: buildHeaders(accessToken, true),
    body: formData,
  })
  if (!response.ok) await handleError(response, "خطا در ارسال تجربه")
  return response.json()
}

export async function fetchUserReviewDetail(
  reviewId: number
): Promise<UserReviewDetail> {
  const response = await fetch(`${BASE_URL}/pages/user-reviews/${reviewId}/`, {
    cache: "no-store",
  })
  if (!response.ok) await handleError(response, "خطا در بارگذاری تجربه")
  return safeUserReview(await response.json() as UserReviewDetail)
}

// ---------- Donations ----------

export interface CreateDonationData {
  amount: number
  note?: string
  campaign?: number
}

export async function createDonation(
  data: CreateDonationData,
  accessToken: string
): Promise<PayResponse> {
  const response = await fetch(`${BASE_URL}/community/donations/create/`, {
    method: "POST",
    headers: buildHeaders(accessToken),
    body: JSON.stringify(data),
  });
  if (!response.ok) await handleError(response, "خطا در ایجاد حمایت مالی");
  return response.json();
}

export async function fetchMyDonations(accessToken: string): Promise<Donation[]> {
  const response = await fetch(`${BASE_URL}/community/donations/`, {
    headers: buildHeaders(accessToken),
    cache: "no-store",
  });
  if (!response.ok) await handleError(response, "خطا در بارگذاری سوابق حمایت");
  return unwrapList<Donation>(response);
}

export async function fetchDonationCampaigns(): Promise<DonationCampaign[]> {
  const response = await fetch(`${BASE_URL}/community/donation-campaigns/`, {
    cache: "no-store",
  })
  if (!response.ok) await handleError(response, "خطا در بارگذاری کمپین‌ها")
  return unwrapList<DonationCampaign>(response)
}

export async function fetchDonationCampaign(
  campaignId: number
): Promise<DonationCampaign> {
  const response = await fetch(
    `${BASE_URL}/community/donation-campaigns/${campaignId}/`,
    { cache: "no-store" }
  )
  if (!response.ok) await handleError(response, "خطا در بارگذاری کمپین")
  return response.json()
}

// ---------- Events ----------

export async function fetchEventSeats(eventId: number, accessToken?: string): Promise<{ total_seats: number | null; taken_seats: string[] }> {
  const response = await fetch(`${BASE_URL}/community/events/${eventId}/seats/`, {
    headers: buildHeaders(accessToken),
    cache: "no-store",
  })
  if (!response.ok) await handleError(response, "خطا در دریافت وضعیت صندلی‌ها")
  return response.json()
}

/** Admin-managed hero banner for the events page. Null when unset (caller falls back to defaults). */
export async function fetchEventPageHero(accessToken?: string): Promise<EventPageHero | null> {
  try {
    const response = await fetch(`${BASE_URL}/community/event-page-hero/`, {
      headers: buildHeaders(accessToken),
      cache: "no-store",
    });
    if (!response.ok) return null;
    return (await response.json()) as EventPageHero;
  } catch {
    return null;
  }
}

export async function fetchEvents(accessToken?: string): Promise<Event[]> {
  const response = await fetch(`${BASE_URL}/community/events/`, {
    headers: buildHeaders(accessToken),
    cache: "no-store",
  });
  if (!response.ok) await handleError(response, "خطا در بارگذاری رویدادها");
  return unwrapList<Event>(response);
}

/** Works with both the current numeric id endpoint and a future slug endpoint. */
export async function fetchEventDetail(
  identifier: number | string,
  accessToken?: string
): Promise<Event> {
  const response = await fetch(`${BASE_URL}/community/events/${identifier}/`, {
    headers: buildHeaders(accessToken),
    cache: "no-store",
  })
  if (!response.ok) await handleError(response, "خطا در بارگذاری رویداد")
  return response.json()
}

/** Backwards-compatible alias kept for existing callers. */
export async function fetchEvent(id: number): Promise<Event> {
  return fetchEventDetail(id)
}

export async function registerEvent(
  eventId: number,
  accessToken: string,
  seatNumber?: number,
  seatNumbers?: number[]
): Promise<EventTicket | { tickets: EventTicket[] } | PayResponse> {
  const response = await fetch(
    `${BASE_URL}/community/events/${eventId}/register/`,
    {
      method: "POST",
      headers: buildHeaders(accessToken),
      body: seatNumbers?.length ? JSON.stringify({ seat_numbers: seatNumbers }) : seatNumber ? JSON.stringify({ seat_number: seatNumber }) : undefined,
    }
  );
  if (!response.ok) await handleError(response, "خطا در ثبت‌نام رویداد");
  return response.json();
}

export async function fetchMyTickets(accessToken: string): Promise<EventTicket[]> {
  const response = await fetch(`${BASE_URL}/community/events/my-tickets/`, {
    headers: buildHeaders(accessToken),
    cache: "no-store",
  });
  if (!response.ok) await handleError(response, "خطا در بارگذاری بلیت‌ها");
  return unwrapList<EventTicket>(response);
}

export async function checkInTicket(
  ticketCode: string,
  accessToken: string
): Promise<CheckInResponse> {
  const response = await fetch(`${BASE_URL}/community/events/check-in/`, {
    method: "POST",
    headers: buildHeaders(accessToken),
    body: JSON.stringify({ ticket_code: ticketCode }),
  })
  if (!response.ok) await handleError(response, "خطا در ثبت حضور")
  return response.json()
}

export async function fetchEventAttendees(
  eventId: number,
  accessToken: string
): Promise<EventAttendee[]> {
  const response = await fetch(
    `${BASE_URL}/community/events/${eventId}/attendees/`,
    {
      headers: buildHeaders(accessToken),
      cache: "no-store",
    }
  )
  if (!response.ok) await handleError(response, "خطا در بارگذاری لیست حاضران")
  return unwrapList<EventAttendee>(response)
}
