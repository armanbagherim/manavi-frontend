import Link from "next/link"
import { HeartHandshake, HandHeart } from "lucide-react"

export default function LandingSupportOptions() {
  return (
    <section className="homepage-support-options" dir="rtl" aria-labelledby="support-options-title">
      <div className="homepage-container">
        <h2 id="support-options-title">همراهی با طریق شکرگزاری</h2>
        <p className="homepage-support-lead">با مشارکت در کمپین‌ها یا حمایت مالی، همراه این مسیر باشید.</p>
        <div className="homepage-support-grid">
          <article>
            <div className="homepage-support-heading"><HeartHandshake aria-hidden="true" /><h3>کمپین‌های حمایتی</h3></div>
            <p>کمپین‌های جاری را ببینید و برای مشارکت، کمپین مورد نظر خود را انتخاب کنید.</p>
            <Link href="/support#campaigns" className="homepage-action">مشاهده کمپین‌ها ←</Link>
          </article>
          <article>
            <div className="homepage-support-heading"><HandHeart aria-hidden="true" /><h3>حمایت مالی</h3></div>
            <p>با حمایت مالی خود، به گسترش آموزش‌های معنوی و رسیدن این پیام به افراد بیشتری کمک کنید.</p>
            <Link href="/support" className="homepage-action">حمایت مالی ←</Link>
          </article>
        </div>
      </div>
    </section>
  )
}
