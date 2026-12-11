import { OrderItemsList } from "./order-items-list";
import { OrderItemsResponse } from "@/types/order";

interface OrderPageWrapperProps {
  orderItems: OrderItemsResponse | null;
}

export function OrderPageWrapper({ orderItems }: OrderPageWrapperProps) {
  return <OrderItemsList orderItems={orderItems} />;
}
