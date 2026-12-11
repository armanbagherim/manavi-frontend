"use client";

import { OrderProductCard } from "./order-product-card";
import { EmptyState } from "@/components/shared";
import { Separator } from "@/components/ui/separator";
import { UserCourseCard } from "../../my-courses/_components/user-course-card";
import { UserCourse } from "@/types/user-courses";
import { OrderItemsResponse } from "@/types/order";

interface OrderItemsListProps {
  orderItems: OrderItemsResponse | null;
}

export function OrderItemsList({ orderItems }: OrderItemsListProps) {
  // Empty state
  if (
    !orderItems ||
    (orderItems.courses?.length === 0 && orderItems.products?.length === 0)
  ) {
    return (
      <EmptyState
        title="سفارشی یافت نشد"
        description="شما هنوز هیچ سفارشی ثبت نکرده‌اید."
        buttonText="مشاهده محصولات"
        onAction={() => (window.location.href = "/marketplace")}
        showButton={true}
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* Courses Section */}
      {orderItems.courses?.length > 0 && (
        <div>
          <h2 className="text-lg font-medium mb-3 text-neutral-600">دوره ها</h2>
          <Separator className="mt-2 mb-4 bg-neutral-400" />
          <div className="space-y-4">
            {orderItems.courses?.map((course) => {
              // Convert OrderItemCourse to UserCourse format
              const userCourse: UserCourse = {
                id: course.id,
                title: course.title,
                sub_title: course.sub_title,
                slug: course.slug,
                image_url: course.image_url,
                price: course.price,
                final_price: course.final_price,
                has_access: course.has_access,
                is_favorite: course.is_favorite,
                progress_percentage: course.progress_percentage,
                created_at: course.created_at,
              };
              return <UserCourseCard key={course.id} course={userCourse} />;
            })}
          </div>
        </div>
      )}

      {/* Products Section */}
      {orderItems.products?.length > 0 && (
        <div>
          <h2 className="text-lg font-medium mb-3 text-neutral-600">محصولات</h2>
          <Separator className="mt-2 mb-4 bg-neutral-400" />
          <div className="space-y-4">
            {orderItems.products?.map((product) => (
              <OrderProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
