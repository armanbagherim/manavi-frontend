import { CalendarCheck } from "lucide-react";
import type { SessionAttendance } from "../../_lib/profile-data";

const WEEK_DAYS = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];

const ATTENDANCE_STATUS: Record<string, { label: string; className: string }> = {
  attended: { label: "حاضر", className: "bg-emerald-50 text-emerald-700" },
  present: { label: "حاضر", className: "bg-emerald-50 text-emerald-700" },
  absent: { label: "غایب", className: "bg-red-50 text-red-700" },
  missed: { label: "غایب", className: "bg-red-50 text-red-700" },
  registered: {
    label: "ثبت‌شده",
    className: "bg-amber-50 text-amber-700",
  },
  pending: { label: "در انتظار", className: "bg-amber-50 text-amber-700" },
  cancelled: {
    label: "لغو شده",
    className: "bg-neutral-100 text-neutral-700",
  },
};

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function scheduleLabel(item: SessionAttendance) {
  const parts: string[] = [];
  if (item.schedule_day !== null && item.schedule_day !== undefined) {
    parts.push(WEEK_DAYS[item.schedule_day] ?? "");
  }
  if (item.schedule_time) parts.push(item.schedule_time.slice(0, 5));
  return parts.filter(Boolean).join(" - ");
}

function statusOf(status: string) {
  const known = ATTENDANCE_STATUS[status];
  if (known) return known;
  return {
    label: /[a-z]/i.test(status) ? status : "ثبت‌شده",
    className: "bg-neutral-100 text-neutral-700",
  };
}

export function AttendanceList({
  attendance,
}: {
  attendance: SessionAttendance[];
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <CalendarCheck className="size-5 text-emerald-600" />
        <h2 className="text-xl font-extrabold text-neutral-900">
          سوابق حضور در جلسات
        </h2>
      </div>

      {attendance.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-6 text-center text-sm text-neutral-500">
          تاکنون در هیچ جلسه‌ای حضور نداشته‌اید.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {attendance.map((item) => {
            const status = statusOf(item.status);
            const schedule = scheduleLabel(item);
            return (
              <div
                key={item.session_id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200/70 bg-white p-4"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-bold text-neutral-900">
                    {item.title}
                  </span>
                  <span className="text-xs text-neutral-500">
                    {[
                      schedule,
                      item.attended_at ? formatDate(item.attended_at) : "",
                    ]
                      .filter(Boolean)
                      .join(" — ")}
                  </span>
                </div>
                <span
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold ${status.className}`}
                >
                  {status.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
