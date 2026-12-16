"use client"

import Image from "next/image"
import Link from "next/link"
import type { MarketplaceProduct } from "@/types/marketplace"
import { formatNumber } from "@/lib/utils"
import { QuantityControlButton } from "@/components/shared/quantity-control-button"
import { useIsProductInBasket } from "@/hooks/use-basket"
import { ArrowLeft, ShoppingCart } from "lucide-react"

export default function LandingFeaturedBooks({ books }: { books: MarketplaceProduct[] }) {
  if (!books.length) return null
  return (
    <section className="homepage-container homepage-featured-books-section" dir="rtl" aria-labelledby="homepage-featured-books-title">
      <header className="homepage-featured-books-heading">
        <h2 id="homepage-featured-books-title">محبوب‌ترین کتاب‌ها</h2>
      </header>
      <div className="homepage-featured-books">
        {books.map((book, index) => (
          <FeaturedBookCard key={book.id} book={book} index={index} />
        ))}
      </div>
    </section>
  )
}

function FeaturedBookCard({ book, index }: { book: MarketplaceProduct; index: number }) {
  const { isInBasket } = useIsProductInBasket(book.id)

  return (
    <article className="homepage-book-card">
      <Link href={`/marketplace/${book.id}/${book.slug}`} className="homepage-book-image">
        {book.image_url && <Image src={book.image_url} alt={book.title} fill priority sizes="(max-width: 767px) 100vw, 33vw" className="object-contain" />}
        <span className="homepage-book-overlay">
          <span className="homepage-book-number">{formatNumber(index + 1)}</span>
          <span className="homepage-book-title">{book.title}</span>
          {book.sub_title && <span className="homepage-book-subtitle">{book.sub_title}</span>}
        </span>
      </Link>
      <div className="homepage-book-actions">
        <span className="homepage-book-price">{formatNumber(book.final_price)} تومان</span>
        <Link href={`/marketplace/${book.id}/${book.slug}`} className="homepage-text-link">جزئیات کتاب ←</Link>
        <QuantityControlButton
          itemId={book.id}
          addButtonText="افزودن به سبد خرید"
          loadingText="در حال افزودن..."
          productType="physical"
          maxQuantity={book.quantity}
          className="homepage-book-add"
        />
        {isInBasket && (
          <Link href="/basket" className="homepage-book-cart">
            <ShoppingCart className="size-4" />
            سبد خرید من
            <ArrowLeft className="size-4" />
          </Link>
        )}
      </div>
    </article>
  )
}
