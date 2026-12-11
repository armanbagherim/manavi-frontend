import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { UserCoursesList } from "./_components/user-courses-list";
import { fetchUserCoursesServer } from "@/lib/api/courses";
import { ErrorState } from "@/components/shared";

export default async function MyCoursesPage() {
  const session = await auth();
  if (!session?.accessToken) {
    redirect("/login");
  }

  // Fetch data on the server
  let courses;
  try {
    courses = await fetchUserCoursesServer(session.accessToken);
  } catch (error) {
    console.error("Failed to fetch user courses:", error);
    return (
      <ErrorState
        title="خطا در بارگذاری دوره‌ها"
        description="متأسفانه مشکلی در بارگذاری دوره‌های شما پیش آمده است."
        buttonText="تلاش مجدد"
        onRetry={() => window.location.reload()}
      />
    );
  }

  return <UserCoursesList courses={courses} />;
}
