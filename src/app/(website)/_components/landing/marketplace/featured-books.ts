import type { MarketplaceProduct } from "@/types/marketplace"

export const FEATURED_BOOK_TITLES = ["تحول در ارتباط با خدا", "شکرگزاری", "مدرسه معنوی"] as const

function normalizeTitle(title: string) {
  return title.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\s‌]+/g, "")
}

export function selectFeaturedBooks(products: MarketplaceProduct[]) {
  return FEATURED_BOOK_TITLES.flatMap((title) => {
    const book = products.find((product) => product.type === "physical" && normalizeTitle(product.title).includes(normalizeTitle(title)))
    return book ? [book] : []
  })
}
