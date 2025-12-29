import { RoleGuard } from "@/features/identity/hooks/useRoleGuard";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await RoleGuard(async () => {
    // بررسی نقش کاربر
    // اگر نقش مناسب نبود، redirect به /unauthorized
    // فرض: getUserRoles returns ['Admin', 'User']
    const roles = await fetch("/api/User/AuthorizeMethod").then(res => res.json());
    if (!roles.includes("Admin")) {
      throw new Error("Unauthorized");
    }
  });

  return <div className="admin-layout">{children}</div>;
}
