import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Download, Headphones } from "lucide-react"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { WaveformAudioPlayer } from "@/components/media"
import { getRadioPost } from "../data"

export default async function RadioPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^\d+$/.test(id)) notFound()
  const post = await getRadioPost(id)
  if (!post) notFound()

  return (
    <main className="container min-h-dvh pb-16 pt-6" dir="rtl">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "رادیو شکرگزاری", href: "/radio" }, { label: post.title, isActive: true }]} />
      <article id="text" className="mt-6 scroll-mt-24 overflow-hidden rounded-3xl border border-neutral-200/70 bg-white p-5 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.3)] sm:p-8">
        {post.cover && <div className="relative mb-6 aspect-[2/1] overflow-hidden rounded-2xl bg-neutral-100"><Image src={post.cover} alt={post.title} fill sizes="(max-width: 768px) 100vw, 1100px" className="object-cover" /></div>}
        <h1 className="text-2xl font-extrabold leading-10 text-neutral-900 sm:text-3xl">{post.title}</h1>
        <div className="prose mt-6 max-w-none whitespace-pre-line text-right leading-8 text-neutral-700" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
      <section id="audio" className="mt-6 scroll-mt-24 rounded-3xl border border-neutral-200/70 bg-white p-5 sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-neutral-900"><Headphones className="size-5 text-primary" /> فایل‌های صوتی</h2>
        {post.audios.length ? <div id="downloads" className="mt-5 space-y-4 scroll-mt-24">{post.audios.map((audio) => (
          <div key={audio.id} className="rounded-2xl border border-neutral-200 bg-neutral-50/50 p-4">
            <h3 className="mb-3 text-sm font-bold text-neutral-800">{audio.title}</h3>
            {audio.audio_url ? <><WaveformAudioPlayer src={audio.audio_url} title={audio.title} proxyPlayback /><a href={`${process.env.NEXT_PUBLIC_API_V1}/pages/radio-posts/${post.id}/audio/${audio.id}/download/`} className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold text-primary"><Download className="size-4" /> دانلود فایل صوتی</a></> : <p className="text-sm text-neutral-400">فایل صوتی در دسترس نیست.</p>}
          </div>
        ))}</div> : <p className="mt-4 text-sm text-neutral-500">فایل صوتی برای این نوشته موجود نیست.</p>}
      </section>
      <Link href="/radio" className="mt-6 inline-flex text-sm font-bold text-primary">بازگشت به نوشته‌های رادیو</Link>
    </main>
  )
}
