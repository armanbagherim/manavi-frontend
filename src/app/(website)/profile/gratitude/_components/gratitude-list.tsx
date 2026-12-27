import { publicName } from "@/lib/public-name"
import { Heart, Mic } from "lucide-react";
import type { MyGratitudePost } from "../../_lib/profile-data";
import { toPersianDigits } from "@/components/ui/input";

const CATEGORY_LABELS: Record<string, string> = {
  general: "عمومی",
  family: "خانواده",
  work: "کار",
  health: "سلامت",
  spiritual: "معنوی",
  other: "سایر",
};

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export function GratitudeList({ posts }: { posts: MyGratitudePost[] }) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Heart className="size-5 text-emerald-600" />
        <h2 className="text-xl font-extrabold text-neutral-900">
          یادداشت‌های سپاسگزاری من
        </h2>
      </div>

      {posts.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-6 text-center text-sm text-neutral-500">
          هنوز یادداشت سپاسگزاری منتشر نکرده‌اید.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex flex-col gap-2 rounded-2xl border border-neutral-200/70 bg-white p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-neutral-900">
                  {publicName(post.user_name, post.is_anonymous ? "کاربر ناشناس" : "کاربر")}
                </span>
                <span className="text-xs text-neutral-500">
                  {formatDate(post.created_at)}
                </span>
              </div>

              <p className="text-sm leading-7 text-neutral-700 whitespace-pre-line">
                {post.text}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                {post.category && (
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700">
                    {CATEGORY_LABELS[post.category] ?? post.category}
                  </span>
                )}
                {post.likes_count !== undefined && (
                  <span className="inline-flex items-center gap-1">
                    <Heart className="size-3" />
                    {toPersianDigits(String(post.likes_count))} پسند
                  </span>
                )}
                {post.audio_url && (
                  <a
                    href={post.audio_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-info-300"
                  >
                    <Mic className="size-3" />
                    پخش صوت
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
