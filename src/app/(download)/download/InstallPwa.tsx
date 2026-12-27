"use client"

import { useEffect, useState } from "react"
import { Download, Smartphone } from "lucide-react"
import styles from "./download.module.css"

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>
}

export default function InstallPwa() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null)
  const [helpOpen, setHelpOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
    setIsInstalled(standalone)

    const onPrompt = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as InstallPromptEvent)
    }
    const onInstalled = () => { setIsInstalled(true); setInstallPrompt(null) }
    window.addEventListener("beforeinstallprompt", onPrompt)
    window.addEventListener("appinstalled", onInstalled)

    // Next dynamic metadata may stream the link into <body>. Chromium requires
    // the manifest link in <head>; mount it only on an allowed landing page.
    const addedLinks: HTMLLinkElement[] = []
    const ensureHeadLink = (rel: string, href: string) => {
      if (document.head.querySelector(`link[rel="${rel}"]`)) return
      const link = document.createElement("link")
      link.rel = rel
      link.href = href
      document.head.appendChild(link)
      addedLinks.push(link)
    }
    ensureHeadLink("manifest", "/app.webmanifest")
    ensureHeadLink("apple-touch-icon", "/app-pwa-icon-512.png")
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/app-sw.js", { scope: "/" }).catch(() => undefined)
    }
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt)
      window.removeEventListener("appinstalled", onInstalled)
      addedLinks.forEach(link => link.remove())
    }
  }, [])

  async function install() {
    if (!installPrompt) {
      setHelpOpen(true)
      return
    }
    setBusy(true)
    try {
      await installPrompt.prompt()
      await installPrompt.userChoice
      setInstallPrompt(null)
    } catch {
      setHelpOpen(true)
    } finally {
      setBusy(false)
    }
  }

  if (isInstalled) {
    return <div className={`${styles.installButton} ${styles.installed}`} role="status"><span className={styles.buttonIcon}><Smartphone size={21} aria-hidden="true" /></span><span><strong>نسخه وب روی گوشی نصب است</strong><small>برای بازکردن، آیکون برنامه را بزنید.</small></span></div>
  }

  return <>
    <button className={`${styles.downloadButton} ${styles.pwa}`} type="button" onClick={install} disabled={busy}>
      <span className={styles.buttonIcon}><Smartphone size={21} aria-hidden="true" /></span>
      <span><strong>{busy ? "در حال آماده‌سازی…" : "نصب نسخه وب روی گوشی"}</strong><small>بدون نیاز به فروشگاه برنامه</small></span>
      <Download className={styles.buttonExternal} size={18} aria-hidden="true" />
    </button>
    {helpOpen && <div className={styles.dialogBackdrop} onClick={(event) => { if (event.target === event.currentTarget) setHelpOpen(false) }}>
      <section className={styles.installDialog} role="dialog" aria-modal="true" aria-labelledby="install-title">
        <button className={styles.dialogClose} type="button" onClick={() => setHelpOpen(false)} aria-label="بستن راهنمای نصب">×</button>
        <span className={styles.dialogIcon}><Smartphone size={25} aria-hidden="true" /></span>
        <h2 id="install-title">نصب نسخه وب</h2>
        <p>برنامه از سایت باز می‌شود و برای نصب، چیزی از فروشگاه لازم نیست.</p>
        <div className={styles.instructionBlock}><strong>گوشی اندروید</strong><span>در Chrome، منوی سه‌نقطه را بزنید و «افزودن به صفحه اصلی» یا «نصب برنامه» را انتخاب کنید.</span></div>
        <div className={styles.instructionBlock}><strong>گوشی آیفون</strong><span>در Safari، دکمهٔ اشتراک‌گذاری را بزنید و «افزودن به صفحهٔ اصلی» را انتخاب کنید.</span></div>
        <button className={styles.dialogAction} type="button" onClick={() => setHelpOpen(false)}>متوجه شدم</button>
      </section>
    </div>}
  </>
}
