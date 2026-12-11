import Image from "next/image"
import Link from "next/link"
import { AudioLines, BookOpen, Download, Headphones } from "lucide-react"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { getRadioPosts } from "./data"

export const metadata = { title: "رادیو شکرگزاری", description: "نوشته‌های شکرگزاری را بخوانید یا به فایل‌های صوتی آن‌ها گوش دهید." }

export default async function RadioPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const params = await searchParams
  const page = Math.max(1, Number.parseInt(params.page || "1", 10) || 1)
  let data: Awaited<ReturnType<typeof getRadioPosts>> | null = null
  try { data = await getRadioPosts(page) } catch { /* Show a distinct error state. */ }

  return (
    <main className="container min-h-dvh pb-16" dir="rtl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "رادیو شکرگزاری", isActive: true }]} />
        <BackButton useStoredPath fallbackPath="/" variant="link" />
      </div>
      <section className="mb-10 rounded-3xl border border-primary/15 bg-gradient-to-br from-white via-white to-primary/5 p-6 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.45)] sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary"><AudioLines className="size-4" /> رادیو شکرگزاری</span>
        <h1 className="mt-4 text-2xl font-extrabold text-neutral-900 sm:text-3xl">بخوانید، بشنوید، همراه شوید</h1>
        <p className="mt-3 text-sm leading-7 text-neutral-500">نوشته‌های شکرگزاری را مطالعه کنید یا فایل‌های صوتی هر نوشته را بشنوید.</p>
      </section>
      {!data ? <p role="alert" className="rounded-3xl border bg-white p-8 text-center text-sm text-neutral-500">بارگذاری نوشته‌ها ممکن نشد؛ لطفاً دوباره تلاش کنید.</p>
        : !data.results.length ? <p className="rounded-3xl border bg-white p-8 text-center text-sm text-neutral-500">هنوز نوشته‌ای منتشر نشده است.</p>
        : <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{data.results.map((post) => (
          <article key={post.id} className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200/70 bg-white p-4 shadow-[0_24px_70px_-50px_rgba(14,180,141,0.45)]">
            <Link href={`/radio/${post.id}`} className="relative block aspect-[16/9] overflow-hidden rounded-2xl bg-primary/5">
              {post.cover ? <Image src={post.cover} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /> : <span className="flex h-full items-center justify-center text-primary/40"><AudioLines className="size-12" /></span>}
            </Link>
            <div className="flex flex-1 flex-col gap-3 pt-4">
              <Link href={`/radio/${post.id}`} className="text-lg font-extrabold text-neutral-900 hover:text-primary">{post.title}</Link>
              <p className="line-clamp-3 text-sm leading-7 text-neutral-500">{post.summary}</p>
              <div className="mt-auto grid grid-cols-1 gap-2 pt-3 sm:grid-cols-3">
                {post.audios.length > 0 ? <><Link href={`/radio/${post.id}#downloads`} className="flex min-h-10 items-center justify-center gap-1 rounded-xl bg-neutral-100 px-2 text-xs font-bold text-neutral-700"><Download className="size-4" /> دانلود صدا</Link><Link href={`/radio/${post.id}#audio`} className="flex min-h-10 items-center justify-center gap-1 rounded-xl bg-primary/10 px-2 text-xs font-bold text-primary"><Headphones className="size-4" /> پخش آنلاین</Link></> : <span className="col-span-2 flex items-center text-xs text-neutral-400">فایل صوتی موجود نیست</span>}
                <Link href={`/radio/${post.id}#text`} className="flex min-h-10 items-center justify-center gap-1 rounded-xl bg-primary px-2 text-xs font-bold text-white"><BookOpen className="size-4" /> مطالعه متن</Link>
              </div>
            </div>
          </article>
        ))}</div>}
      {data && (data.previous || data.next) && <nav aria-label="صفحه‌بندی نوشته‌ها" className="mt-8 flex justify-center gap-3">{data.previous && <Link className="rounded-full border px-5 py-2 text-sm" href={`/radio?page=${page - 1}`}>صفحه قبل</Link>}{data.next && <Link className="rounded-full border px-5 py-2 text-sm" href={`/radio?page=${page + 1}`}>صفحه بعد</Link>}</nav>}
    </main>
  )
}
