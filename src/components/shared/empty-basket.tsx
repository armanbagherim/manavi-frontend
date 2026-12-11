import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBasket } from "lucide-react";
import { BackButton } from "@/components/shared";
import Link from "next/link";

interface EmptyBasketProps {
  title?: string;
  description?: string;
  showBackButton?: boolean;
}

export function EmptyBasket({
  title = "سبد خرید شما خالی است",
  description = "برای شروع خرید، محصولات مورد نظر خود را به سبد خرید اضافه کنید",
  showBackButton = true,
}: EmptyBasketProps) {
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
          <ShoppingBasket className="w-10 h-10 text-muted-foreground" />
        </div>

        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground mb-6">{description}</p>

        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <Link href="/courses" className="flex-1">
            <Button className="w-full" variant="default">
              مشاهده دوره‌ها
            </Button>
          </Link>

          <Link href="/marketplace" className="flex-1">
            <Button className="w-full" variant="outline">
              مشاهده محصولات
            </Button>
          </Link>
        </div>

        {showBackButton && (
          <div className="mt-4">
            <BackButton
              useStoredPath={true}
              fallbackPath="/"
              variant="ghost"
              className="text-muted-foreground"
            >
              بازگشت به صفحه اصلی
            </BackButton>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
