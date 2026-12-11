export interface MarketplaceProduct {
  id: number
  title: string
  description: string
  sub_title: string
  slug: string
  image_url: string
  price: number
  quantity: number
  type: "physical" | "digital"
  final_price: number
  has_discount: boolean
  is_favorite: boolean
}

export interface MarketplaceProductDetail extends MarketplaceProduct {
  description: string
  rich_content?: string
  category: string
  download_file: string | null
  file_format: string | null
  has_access: boolean
  is_in_basket: boolean
  quantity_in_basket: number
  has_bought: boolean
  is_favorite: boolean
}

export type MarketplaceListResponse =
  import("@/hooks/use-infinite-fetch").PaginatedResponse<MarketplaceProduct>

export interface MarketplaceFilters {
  category?: string
  type?: string
  ordering?: string
  search?: string
  page?: number
}
