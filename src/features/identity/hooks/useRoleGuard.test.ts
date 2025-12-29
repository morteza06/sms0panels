import { RoleGuard } from "./useRoleGuard";

async function testRoleGuard() {
  try {
    await RoleGuard(async () => {
      const roles = await fetch("/api/User/AuthorizeMethod").then(res => res.json());
      console.log("🔍 Roles fetched:", roles);
      if (!roles.includes("Admin")) throw new Error("Unauthorized");
    });
    console.log("✅ Access granted");
  } catch (err:unknown) {
    console.error("❌ Access denied:", err);
  }
}

testRoleGuard();
