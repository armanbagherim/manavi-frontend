import Image from "next/image"
import Link from "next/link"
import type { MarketplaceProduct } from "@/types/marketplace"
import { formatNumber } from "@/lib/utils"

export default function LandingFeaturedBooks({ books }: { books: MarketplaceProduct[] }) {
  if (!books.length) return null
  return (
    <section className="homepage-container homepage-featured-books" dir="rtl" aria-label="کتاب‌های طریق شکرگزاری">
      {books.map((book, index) => (
        <Link key={book.id} href={`/marketplace/${book.id}/${book.slug}`} className="homepage-book-shortcut">
          <span className="homepage-book-number" aria-hidden="true">{formatNumber(index + 1)}</span>
          {book.image_url && <div className="homepage-book-image"><Image src={book.image_url} alt="" fill sizes="(max-width: 767px) 80vw, 30vw" className="object-contain" /></div>}
          <h2>{book.title}</h2>
          <span className="homepage-text-link">{book.quantity > 0 ? "مشاهده و خرید کتاب" : "مشاهده کتاب"} ←</span>
        </Link>
      ))}
    </section>
  )
}
