import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ErrorState } from "@/components/shared";
import { fetchMySessionAttendance } from "../_lib/profile-data";
import { AttendanceList } from "./_components/attendance-list";

export const metadata = {
  title: "سوابق حضور در جلسات",
};

export default async function AttendancePage() {
  const session = await auth();
  if (!session?.accessToken) {
    redirect("/login");
  }

  let attendance;
  try {
    attendance = await fetchMySessionAttendance(session.accessToken);
  } catch (error) {
    console.error("Failed to fetch session attendance:", error);
    return (
      <ErrorState
        title="خطا در بارگذاری سوابق حضور"
        description="متأسفانه مشکلی در بارگذاری سوابق حضور شما در جلسات پیش آمده است."
      />
    );
  }

  return <AttendanceList attendance={attendance} />;
}
