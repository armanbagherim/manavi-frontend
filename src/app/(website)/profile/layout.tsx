import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BackButton } from "@/components/shared";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { UserMenuCard } from "./_components/user-menu-card";

interface ProfileLayoutProps {
  children: React.ReactNode;
}

export default async function ProfileLayout({ children }: ProfileLayoutProps) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "پروفایل", isActive: true },
  ];

  return (
    <main className="container min-h-dvh">
      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div>

      {/* Desktop Layout: 80% main content, 20% sidebar (sidebar first) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-8">
        <div className="lg:col-span-3">
          <div className="sticky top-8">
            <UserMenuCard />
          </div>
        </div>

        <div className="lg:col-span-9">{children}</div>
      </div>
    </main>
  );
}
