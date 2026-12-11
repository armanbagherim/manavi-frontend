import type { MarketplaceProduct } from "@/types/marketplace"
import MarketplaceItem from "../../../marketplace/_components/marketplace-item"

type MarketplaceCardProps = {
  product: MarketplaceProduct
  className?: string
  ctaText?: string
}

export default function MarketplaceCard({ product, className, ctaText = "مشاهده محصول" }: MarketplaceCardProps) {
  return (
    <div className={["h-full", className].filter(Boolean).join(" ")}>
      <MarketplaceItem
        id={String(product.id)}
        title={product.title}
        description={product.sub_title}
        price={product.final_price}
        originalPrice={product.price}
        imageUrl={product.image_url}
        hasDiscount={product.has_discount}
        type={product.type}
        slug={product.slug}
        isFavorite={product.is_favorite}
        ctaText={ctaText}
      />
    </div>
  )
}
