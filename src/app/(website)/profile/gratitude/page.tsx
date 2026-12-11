import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ErrorState } from "@/components/shared";
import { fetchMyGratitudePosts } from "../_lib/profile-data";
import { GratitudeList } from "./_components/gratitude-list";

export const metadata = {
  title: "یادداشت‌های سپاسگزاری من",
};

export default async function GratitudePage() {
  const session = await auth();
  if (!session?.accessToken) {
    redirect("/login");
  }

  let posts;
  try {
    posts = await fetchMyGratitudePosts(session.accessToken);
  } catch (error) {
    console.error("Failed to fetch gratitude posts:", error);
    return (
      <ErrorState
        title="خطا در بارگذاری یادداشت‌ها"
        description="متأسفانه مشکلی در بارگذاری یادداشت‌های سپاسگزاری شما پیش آمده است."
      />
    );
  }

  return <GratitudeList posts={posts} />;
}
