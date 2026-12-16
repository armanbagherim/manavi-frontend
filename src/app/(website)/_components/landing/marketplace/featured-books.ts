import type { MarketplaceProduct } from "@/types/marketplace"

export const FEATURED_BOOK_TITLES = ["تحول در ارتباط با خدا", "شکرگزاری", "مدرسه معنوی"] as const

function normalizeTitle(title: string) {
  return title.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\s‌]+/g, "")
}

export function selectFeaturedBooks(products: MarketplaceProduct[]) {
  return FEATURED_BOOK_TITLES.flatMap((title) => {
    const matches = products.filter((product) => product.type === "physical" && normalizeTitle(product.title).includes(normalizeTitle(title)))
    // shortcut: the refreshed gratitude cover is catalog product 3; update if catalog IDs change.
    const book = title === "شکرگزاری" ? matches.find((product) => product.id === 3) ?? matches[0] : matches[0]
    return book ? [book] : []
  })
}
