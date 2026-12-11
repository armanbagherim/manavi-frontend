import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BackButton } from "@/components/shared";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center container p-4">
      <Card className="w-full max-w-md text-center bg-transparent border-none">
        <CardHeader className="space-y-4">
          <div className="mx-auto w-24 h-24 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
            <span className="text-4xl font-bold text-red-600 dark:text-red-400">
              ۴۰۴
            </span>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            صفحه مورد نظر یافت نشد
          </CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد یا به آدرس دیگری
            منتقل شده است.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            <p>ممکن است آدرس اشتباه باشد یا صفحه حذف شده باشد.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <BackButton
              useStoredPath={true}
              fallbackPath="/"
              variant="default"
              className="w-full sm:w-auto"
            >
              بازگشت به صفحه اصلی
            </BackButton>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
