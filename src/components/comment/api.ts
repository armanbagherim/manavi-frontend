import type {
  CommentLikeResponse,
  CommentReply,
} from "@/types/comment";

const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!;

function buildHeaders(accessToken?: string) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  return headers;
}

async function handleError(
  response: Response,
  fallback: string
): Promise<never> {
  let message = fallback;
  try {
    const data = await response.json();
    if (data?.detail) message = data.detail;
    else if (data?.message) message = data.message;
    else if (data?.error) message = data.error;
  } catch {
    // Keep the fallback message when the error body is not JSON.
  }
  throw new Error(message);
}

export async function likeComment(
  commentId: string,
  accessToken: string
): Promise<CommentLikeResponse> {
  const response = await fetch(
    `${BASE_URL}/base/comments/${commentId}/like/`,
    { method: "POST", headers: buildHeaders(accessToken) }
  );
  if (!response.ok) await handleError(response, "خطا در ثبت پسندیدن");
  return response.json();
}

export async function unlikeComment(
  commentId: string,
  accessToken: string
): Promise<CommentLikeResponse> {
  const response = await fetch(
    `${BASE_URL}/base/comments/${commentId}/unlike/`,
    { method: "POST", headers: buildHeaders(accessToken) }
  );
  if (!response.ok) await handleError(response, "خطا در لغو پسندیدن");
  return response.json();
}

export async function fetchCommentReplies(
  commentId: string,
  accessToken?: string
): Promise<CommentReply[]> {
  const response = await fetch(
    `${BASE_URL}/base/comments/${commentId}/replies/`,
    { headers: buildHeaders(accessToken), cache: "no-store" }
  );
  if (!response.ok) await handleError(response, "خطا در بارگذاری پاسخ‌ها");
  const data = await response.json();
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
}

export async function createCommentReply(
  commentId: string,
  content: string,
  accessToken: string
): Promise<CommentReply> {
  const response = await fetch(
    `${BASE_URL}/base/comments/${commentId}/replies/`,
    {
      method: "POST",
      headers: buildHeaders(accessToken),
      body: JSON.stringify({ content }),
    }
  );
  if (!response.ok) await handleError(response, "خطا در ارسال پاسخ");
  return response.json();
}
