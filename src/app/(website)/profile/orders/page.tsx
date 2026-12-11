import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { OrderPageWrapper } from "./_components/order-page-wrapper";
import { fetchOrderItemsServer } from "@/lib/api/order";
import { ErrorState } from "@/components/shared";

export default async function OrdersPage() {
  const session = await auth();
  if (!session?.accessToken) {
    redirect("/login");
  }

  // Fetch data on the server
  let orderItems;
  try {
    orderItems = await fetchOrderItemsServer(session.accessToken);
  } catch (error) {
    console.error("Failed to fetch order items:", error);
    return (
      <ErrorState
        title="خطا در بارگذاری سفارشات"
        description="متأسفانه مشکلی در بارگذاری سفارشات شما پیش آمده است."
        buttonText="تلاش مجدد"
        onRetry={() => window.location.reload()}
      />
    );
  }

  return <OrderPageWrapper orderItems={orderItems} />;
}
