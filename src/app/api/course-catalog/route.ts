import { NextRequest, NextResponse } from "next/server"
import { getCatalogCourses } from "@/app/(website)/courses/data/catalog-server"
import type { CourseFilters } from "@/types/course"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams
  const filters: CourseFilters = {}
  const keys = ["category", "type", "status", "level", "ordering", "search"] as const
  for (const key of keys) {
    const value = params.get(key)
    if (value && value !== "all") filters[key] = value
  }
  const page = Number(params.get("page") ?? 1)
  if (!Number.isSafeInteger(page) || page < 1) return NextResponse.json({ error: "Invalid page" }, { status: 400 })
  try {
    return NextResponse.json(await getCatalogCourses(filters, page), { headers: { "Cache-Control": "private, no-store" } })
  } catch {
    return NextResponse.json({ error: "Course catalog temporarily unavailable" }, { status: 502 })
  }
}
