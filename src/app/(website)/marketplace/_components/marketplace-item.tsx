import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Package, Smartphone } from "lucide-react"
import { FavoriteToggle } from "@/components/shared"
import { formatNumber, formatPrice } from "@/lib/utils"

interface MarketplaceItemProps {
  id?: string
  title: string
  description?: string
  price: number
  imageUrl?: string
  hasDiscount?: boolean
  originalPrice: number
  type?: "physical" | "digital"
  slug?: string
  isFavorite?: boolean
  ctaText?: string
}

export default function MarketplaceItem({
  id = "1", title, description, price, imageUrl, hasDiscount = false,
  originalPrice, type = "physical", slug, isFavorite = false, ctaText = "مشاهده",
}: MarketplaceItemProps) {
  const discount = originalPrice > 0 ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0
  const Icon = type === "digital" ? Smartphone : Package
  const href = slug ? `/marketplace/${id}/${slug}` : `/marketplace/${id}`

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200/70 bg-white p-3 shadow-[0_24px_70px_-52px_rgba(14,180,141,0.55)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_60px_-35px_rgba(14,180,141,0.45)]">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100">
        <Link href={href} aria-label={`مشاهده ${title}`} className="absolute inset-0">
          {imageUrl ? <Image src={imageUrl} alt={title} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" /> : <span className="flex h-full items-center justify-center text-neutral-400"><Package className="size-10" /></span>}
        </Link>
        <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1.5 text-[10px] font-bold text-neutral-700 shadow-sm">
          <Icon className="size-3 text-primary" /> {type === "digital" ? "دیجیتال" : "فیزیکی"}
        </span>
        <div className="absolute left-3 top-3"><FavoriteToggle contentType="product" objectId={Number(id)} isFavorite={isFavorite} variant="icon" /></div>
        {hasDiscount && discount > 0 && <span className="absolute bottom-3 right-3 rounded-full bg-secondary px-3 py-1 text-xs font-extrabold text-neutral-900">{formatNumber(discount)}٪ تخفیف</span>}
      </div>
      <div className="flex flex-1 flex-col gap-3 px-1 pb-1 pt-4">
        <Link href={href} className="line-clamp-2 min-h-12 text-sm font-extrabold leading-6 text-neutral-900 transition group-hover:text-primary sm:text-base">{title}</Link>
        {description && <p className="line-clamp-2 text-xs leading-6 text-neutral-500">{description}</p>}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 border-t border-neutral-100 pt-3">
          <span className="text-[11px] text-neutral-400">هزینه محصول</span>
          <div className="text-left">
            {hasDiscount && originalPrice > price && <span className="block text-xs text-neutral-400 line-through">{formatPrice(originalPrice)}</span>}
            <span className="text-sm font-extrabold text-neutral-900">{price > 0 ? <>{formatPrice(price)} <span className="text-[10px] text-neutral-400">تومان</span></> : "رایگان"}</span>
          </div>
        </div>
        <Link href={href} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-l from-primary to-primary/85 text-xs font-extrabold text-white shadow-[0_18px_38px_-16px_rgba(14,180,141,0.85)] transition hover:shadow-[0_22px_45px_-16px_rgba(14,180,141,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">{ctaText}<ArrowLeft className="size-4" /></Link>
      </div>
    </article>
  )
}
