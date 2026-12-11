import { ProfileField, ProfileSkeleton } from "@/components/shared";
import { getProfileData } from "../actions";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { toPersianDigits } from "@/components/ui/input";

export default async function ProfilePage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  let profile;
  let error: string | null = null;

  try {
    profile = await getProfileData();
  } catch (err) {
    console.error("Error loading profile:", err);
    error =
      err instanceof Error ? err.message : "خطا در بارگذاری اطلاعات پروفایل";
  }

  if (error) {
    return (
      <div className="text-center p-8">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!profile) {
    return <ProfileSkeleton />;
  }

  return (
    <div className="">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* First Row - 3 columns */}
        <div className="lg:col-span-1">
          <ProfileField
            title="نام و نام خانوادگی"
            value={profile?.full_name || undefined}
            field="full_name"
            fieldName="نام و نام خانوادگی"
          />
        </div>

        <div className="lg:col-span-1">
          <ProfileField
            title="شماره تلفن"
            value={
              profile.phone_number
                ? toPersianDigits("0" + profile.phone_number.toString())
                : undefined
            }
            field="phone_number"
            fieldName="شماره تلفن"
            editable={false}
          />
        </div>

        <div className="lg:col-span-1">
          <ProfileField
            title="آدرس ایمیل"
            value={profile?.email || undefined}
            field="email"
            fieldName="آدرس ایمیل"
          />
        </div>

        <div className="lg:col-span-1">
          <ProfileField
            title="استان"
            value={profile?.province?.title || undefined}
            field="province"
            fieldName="استان"
          />
        </div>
        <div className="lg:col-span-1">
          <ProfileField
            title="شهر"
            value={profile?.city?.title || undefined}
            field="city"
            fieldName="شهر"
            editable={!!profile.province}
            provinceId={profile?.province?.id || null}
          />
        </div>
        <div className="lg:col-span-1">
          <ProfileField
            title="کد پستی"
            value={profile?.postal_code || undefined}
            field="postal_code"
            fieldName="کد پستی"
          />
        </div>

        <div className="lg:col-span-3">
          <ProfileField
            title="آدرس محل سکونت"
            value={profile?.address_text || undefined}
            field="address_text"
            fieldName="آدرس محل سکونت"
          />
        </div>
      </div>
    </div>
  );
}
