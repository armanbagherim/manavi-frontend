import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowDownToLine, ExternalLink, RefreshCw, ShieldCheck, Smartphone, Sparkles } from "lucide-react"
import InstallPwa from "./InstallPwa"
import styles from "./download.module.css"

type Channel = "bazaar" | "myket" | "direct"
type Release = {
  version_code: number
  version_name: string
  released_at: string
  changelog: string[]
  mandatory: boolean
  downloads: Record<Channel, string | null>
}
type ReleasePayload = { landing_enabled: boolean; releases: Release[] }

const API_BASE = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1 || "https://api.alirezaabdi.com/api/v1"
const FEATURE_ENABLED = process.env.APP_DOWNLOAD_LANDING_ENABLED === "true"
const DIRECT_DOWNLOAD_HOSTS = (process.env.APP_UPDATE_ALLOWED_HOSTS || "alirezaabdi.com,api.alirezaabdi.com")
  .split(",")
  .map((host) => host.trim().toLowerCase())
  .filter(Boolean)
const PREVIEW_RELEASE: Release = {
  version_code: 3,
  version_name: "1.0.0",
  released_at: "",
  changelog: ["رابط کاربری برنامه و مسیرهای اصلی مرتب‌تر شده‌اند.", "پخش دوره‌ها و جلسه‌های صوتی در برنامه در دسترس است.", "بخش خرید و پیگیری سفارش‌ها ساده‌تر شده است."],
  mandatory: false,
  downloads: { bazaar: null, myket: null, direct: null },
}

async function getReleases(): Promise<ReleasePayload | null> {
  try {
    const response = await fetch(`${API_BASE.replace(/\/+$/, "")}/app-releases/`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(6000),
    })
    if (!response.ok) return null
    const data = (await response.json()) as ReleasePayload
    if (!data || typeof data.landing_enabled !== "boolean" || !Array.isArray(data.releases)) return null
    return data
  } catch {
    return null
  }
}

function safeDownloadUrl(value: string | null | undefined, channel: Channel): string | null {
  if (!value) return null
  try {
    const url = new URL(value)
    if (url.protocol !== "https:" || url.username || url.password || url.port || url.search || url.hash) return null
    const host = url.hostname.toLowerCase()
    const inDomain = (domain: string) => host === domain || host.endsWith(`.${domain}`)
    const allowed = channel === "bazaar"
      ? inDomain("cafebazaar.ir")
      : channel === "myket"
        ? inDomain("myket.ir")
        : DIRECT_DOWNLOAD_HOSTS.some(inDomain) && url.pathname.toLowerCase().endsWith(".apk")
    return allowed ? url.toString() : null
  } catch {
    return null
  }
}

function formatDate(value: string) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(date)
}

export const dynamic = "force-dynamic"

export default async function DownloadLanding({ searchParams }: { searchParams: Promise<{ preview?: string }> }) {
  const query = await searchParams
  const isPreview = process.env.NODE_ENV !== "production" && query.preview === "1"
  if (!isPreview && !FEATURE_ENABLED) notFound()
  const payload = isPreview ? null : await getReleases()
  if (!isPreview && !payload?.landing_enabled) notFound()

  const releases = (payload?.releases ?? []).slice().sort((a, b) => b.version_code - a.version_code)
  const isSample = isPreview && releases.length === 0
  const visibleReleases = isSample ? [PREVIEW_RELEASE] : releases
  const newestWithLink = (channel: Channel) => visibleReleases.find((item) => safeDownloadUrl(item.downloads?.[channel], channel))
  const bazaarRelease = newestWithLink("bazaar")
  const myketRelease = newestWithLink("myket")
  const directRelease = newestWithLink("direct")
  const channels: Array<{ key: Channel; title: string; release?: Release }> = [
    { key: "bazaar", title: "دریافت از کافه‌بازار", release: bazaarRelease },
    { key: "myket", title: "دریافت از مایکت", release: myketRelease },
    { key: "direct", title: "دانلود مستقیم فایل", release: directRelease },
  ]

  return (
    <main className={styles.page} dir="rtl">
      {isPreview && <div className={styles.previewNotice}><Sparkles size={17} aria-hidden="true" /> پیش‌نمایش محلی طراحی؛ نسخهٔ نمونه ۳ منتشر نشده و هیچ لینک دانلودی فعال نیست.</div>}
      <header className={styles.topbar}>
        <Link href="/" className={styles.brand} aria-label="بازگشت به سایت طریق شکرگزاری">
          <Image className={styles.brandMark} src="/app-pwa-icon-192.png" width={43} height={43} alt="" priority />
          <span><strong>طریق شکرگزاری</strong><small>برنامه همراه شما</small></span>
        </Link>
        <Link className={styles.siteLink} href="/">رفتن به سایت <ExternalLink size={16} aria-hidden="true" /></Link>
      </header>

      <section className={styles.hero} aria-labelledby="download-title">
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}><Smartphone size={17} aria-hidden="true" /> برنامه رسمی طریق شکرگزاری</span>
          <h1 id="download-title">همراهیِ آموزش‌ها،<br /><em>همیشه در دسترس</em></h1>
          <p>دوره‌ها، جلسه‌ها و همراهی‌های سایت را مرتب و ساده، از گوشی‌تان دنبال کنید.</p>
          {visibleReleases[0] && <div className={`${styles.updateBanner} ${visibleReleases[0].mandatory ? styles.updateRequired : ""}`} role="status">
            <span className={styles.updateIcon}><RefreshCw size={18} aria-hidden="true" /></span>
            <span><strong>{isSample ? "نسخهٔ نمونه، هنوز منتشر نشده" : visibleReleases[0].mandatory ? "به‌روزرسانی ضروری" : "آخرین نسخه برنامه"}</strong><small>{isSample ? `نسخه ${visibleReleases[0].version_name} · ساخت ${visibleReleases[0].version_code}` : `نسخه ${visibleReleases[0].version_name}${formatDate(visibleReleases[0].released_at) ? ` · ${formatDate(visibleReleases[0].released_at)}` : ""}`}</small></span>
          </div>}
          <div className={styles.downloadActions} aria-label="روش‌های دریافت برنامه">
            {channels.map(({ key, title, release }) => {
              const url = safeDownloadUrl(release?.downloads?.[key], key)
              const content = <><span className={styles.buttonIcon}><ArrowDownToLine size={21} aria-hidden="true" /></span><span><strong>{title}</strong><small>{url && release ? `نسخه ${release.version_name}` : "لینک این نسخه هنوز ثبت نشده"}</small></span>{url && <ExternalLink className={styles.buttonExternal} size={16} aria-hidden="true" />}</>
              return url
                ? <a key={key} className={`${styles.downloadButton} ${styles[key]}`} href={url} target="_blank" rel="noopener noreferrer">{content}</a>
                : <div key={key} className={`${styles.downloadButton} ${styles.unavailable}`} aria-disabled="true">{content}</div>
            })}
            <InstallPwa />
          </div>
          <p className={styles.trustLine}><ShieldCheck size={17} aria-hidden="true" /> فقط لینک‌های رسمیِ ثبت‌شده نمایش داده می‌شوند.</p>
        </div>
        <div className={styles.heroArt}>
          <div className={styles.artHalo} aria-hidden="true" />
          <div className={styles.phone}>
            <div className={styles.phoneNotch} aria-hidden="true" />
            <div className={styles.phoneScreen}>
              <Image src="/app-home-preview.png" alt="نمونهٔ صفحهٔ اصلی برنامه طریق شکرگزاری" className={styles.appPreview} width={390} height={900} priority />
            </div>
          </div>
          <div className={styles.artCaption}><span><Sparkles size={16} aria-hidden="true" /></span> نمای واقعی برنامه</div>
        </div>
      </section>

      <section className={styles.benefits} aria-label="امکانات برنامه">
        <article><span className={styles.benefitIcon}><RefreshCw size={20} aria-hidden="true" /></span><div><h2>به‌روز و مطمئن</h2><p>خبر نسخه‌های تازه و تغییرات مهم را ببینید.</p></div></article>
        <article><span className={styles.benefitIcon}><Smartphone size={20} aria-hidden="true" /></span><div><h2>ساده در گوشی</h2><p>راه‌های اصلی، مرتب و نزدیک به هم هستند.</p></div></article>
        <article><span className={styles.benefitIcon}><ShieldCheck size={20} aria-hidden="true" /></span><div><h2>انتخاب با شما</h2><p>از بازار، مایکت یا فایل مستقیم دریافت کنید.</p></div></article>
      </section>

      <section className={styles.changelog} aria-labelledby="changes-title">
        <div className={styles.sectionHeading}><div><span className={styles.eyebrow}>تغییرات برنامه</span><h2 id="changes-title">چه چیزهایی تازه شده؟</h2></div><p>تغییرات نسخه‌های منتشرشده، از اولین نسخه به بعد.</p></div>
        {visibleReleases.length ? <div className={styles.releaseList}>{visibleReleases.map((release) => <article className={styles.releaseCard} key={release.version_code}>
          <div className={styles.releaseMeta}><span className={styles.versionBadge}>نسخه {release.version_name}</span>{isSample && <span className={styles.sampleBadge}>پیش‌نویس · منتشرنشده</span>}{release.mandatory && <span className={styles.requiredBadge}>به‌روزرسانی ضروری</span>}<time>{isSample ? "نمونهٔ ساخت ۳" : formatDate(release.released_at) ?? "نسخه منتشرشده"}</time></div>
          {release.changelog.length ? <ul>{release.changelog.map((line, index) => <li key={`${release.version_code}-${index}`}>{line}</li>)}</ul> : <p className={styles.noChanges}>جزئیات این نسخه ثبت نشده است.</p>}
        </article>)}</div> : <div className={styles.emptyState}><span className={styles.emptyIcon}><RefreshCw size={22} aria-hidden="true" /></span><div><strong>هنوز نسخه‌ای برای نمایش ثبت نشده</strong><p>وقتی نسخه اول منتشر شود، تاریخچه تغییرات از همین‌جا شروع می‌شود.</p></div></div>}
      </section>
      <footer className={styles.footer}><span>طریق شکرگزاری</span><Link href="/">بازگشت به وب‌سایت</Link></footer>
    </main>
  )
}
