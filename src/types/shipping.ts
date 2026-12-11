export interface ShippingMethod {
  id: number;
  title: string;
  sub_title: string;
  price: number;
}

export type ShippingMethodsResponse = ShippingMethod[];
