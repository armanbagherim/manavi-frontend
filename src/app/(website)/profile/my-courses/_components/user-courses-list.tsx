"use client";

import { UserCourse } from "@/types/user-courses";
import { UserCourseCard } from "./user-course-card";
import { EmptyState } from "@/components/shared";

interface UserCoursesListProps {
  courses: UserCourse[] | null;
}

export function UserCoursesList({ courses }: UserCoursesListProps) {
  // Empty state
  if (!courses || courses.length === 0) {
    return (
      <EmptyState
        title="دوره‌ای یافت نشد"
        description="شما هنوز هیچ دوره‌ای خریداری نکرده‌اید."
        buttonText="مشاهده دوره‌ها"
        onAction={() => (window.location.href = "/courses")}
        showButton={true}
      />
    );
  }

  return (
    <div className="space-y-4">
      {courses.map((course) => (
        <UserCourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
