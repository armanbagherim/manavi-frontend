import { CommentDto } from "@/types/comment"
import { PaginatedResponse } from "@/types/course"


export const getComments = async (objectId: string, contentType: 'course' | 'post' | 'product', page: number = 1): Promise<PaginatedResponse<CommentDto>> => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_V1}/base/comments/?page=${page}&object_id=${objectId}&content_type=${contentType}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  )

  if (!response.ok) {
    throw new Error("خطا در بارگذاری اطلاعات نظرات")
  }

  return response.json()
}

export const createComment = async (
  objectId: string,
  contentType: 'course' | 'post' | 'product',
  content: string,
  accessToken?: string,
): Promise<CommentDto> => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }
  if (accessToken) headers["Authorization"] = `Bearer ${accessToken}`

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_V1}/base/comments/`, {
    method: "POST",
    headers,
    body: JSON.stringify({ object_id: objectId, content_type: contentType, content }),
  })

  if (!response.ok) {
    throw new Error("خطا در ایجاد نظر")
  }

  return response.json()
}