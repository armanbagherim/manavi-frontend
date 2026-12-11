export interface OrderPreviewRequest {
  discount_code?: string;
  payment_method: string;
  shipping?: number;
}

export interface OrderCreateRequest {
  discount_code?: string;
  notes?: string;
  payment_method: string;
  shipping?: number;
  shipping_full_name?: string;
  shipping_phone_number?: string;
  shipping_email?: string;
  shipping_city?: number;
  shipping_province?: number;
  shipping_address_text?: string;
  shipping_postal_code?: string;
}

export interface OrderCreateResponse {
  order: {
    id: number;
    price: number;
    total_price: number;
    status: number;
    created_at: string;
  };
  payment: {
    msg: string;
    status: number;
    transaction: {
      description: string;
    };
    terminal_url: string;
    terminal_params: Record<string, string | number | boolean>;
    terminal_method: string;
  };
}

export interface BasketSummary {
  total_items: number;
  total_original_price: number;
  items_count: number;
  has_physical_items: boolean;
}

export interface DiscountInfo {
  discount_code: string;
  discount_type: string;
  discount_value: number;
  discount_amount: number;
}

export interface PaymentInfo {
  payment_method: string;
  payment_method_display: string;
}

export interface ShippingInfo {
  shipping_id: number;
  shipping_title: string;
  shipping_sub_title: string;
  shipping_price: number;
  is_required: boolean;
}

export interface PriceBreakdown {
  subtotal: number;
  discount_amount: number;
  subtotal_after_discount: number;
  shipping_cost: number;
  total_price: number;
}

export interface OrderPreviewResponse {
  basket_summary: BasketSummary;
  discount_info: DiscountInfo;
  payment_info: PaymentInfo;
  shipping_info: ShippingInfo;
  price_breakdown: PriceBreakdown;
}

export interface OrderItemCourse {
  id: number;
  title: string;
  sub_title: string;
  slug: string;
  image_url: string;
  price: number;
  final_price: number;
  has_access: boolean;
  progress_percentage: number;
  is_favorite: boolean;
  created_at: string;
}

export interface OrderStatus {
  id: number;
  name: string;
}

export interface OrderItemProduct {
  id: number;
  product_title: string;
  product_image_url: string;
  price: number;
  total_price: number;
  quantity: number;
  created_at: string;
  product_type: "physical" | "digital";
  file_url?: string;
  order_status: OrderStatus;
  is_favorite: boolean;
}

export interface OrderItemsResponse {
  courses: OrderItemCourse[];
  products: OrderItemProduct[];
}
