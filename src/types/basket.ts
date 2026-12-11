export interface BasketItem {
  id: number; // This is now the basket item instance ID
  title: string;
  image: string; // Changed from image_url to image
  original_price: number; // New field
  final_price: number; // Changed from price to final_price
  total_price: number; // New field
  type: "course" | "product";
  slug: string; // Changed from optional to required
  quantity: number;
  item_type: "digital" | "physical"; // New field
  original_object_pk: number; // New field - the actual product/course ID
  created_at: string; // New field
}

export interface Basket {
  id: number;
  courses: BasketItem[];
  products: BasketItem[];
  total_items: number;
  total_price: number;
  total_original_price: number;
  total_discount: number;
  items_count: number;
  created_at: string;
}

export interface BasketResponse {
  id: number;
  courses: BasketItem[];
  products: BasketItem[];
  total_items: number;
  total_price: number;
  total_original_price: number;
  total_discount: number;
  items_count: number;
  created_at: string;
}
