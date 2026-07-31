import "../load-env";
import { db } from "../index";
import { adminUsers } from "../schema";
import { hashPassword } from "@/lib/auth/password";
import { eq } from "drizzle-orm";

async function resetAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@luxedental.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";
  const adminName = process.env.ADMIN_NAME ?? "Admin";

  const passwordHash = await hashPassword(adminPassword);
  const [existing] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, adminEmail))
    .limit(1);

  if (existing) {
    await db
      .update(adminUsers)
      .set({ passwordHash, name: adminName })
      .where(eq(adminUsers.email, adminEmail));
    console.log(`Reset password for: ${adminEmail}`);
  } else {
    await db.insert(adminUsers).values({
      email: adminEmail,
      passwordHash,
      name: adminName,
    });
    console.log(`Created admin user: ${adminEmail}`);
  }

  console.log(`Use password from ADMIN_PASSWORD in .env.local (default: admin123)`);
  process.exit(0);
}

resetAdmin().catch((err) => {
  console.error("Reset admin failed:", err);
  process.exit(1);
});
