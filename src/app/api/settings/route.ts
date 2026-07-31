import { NextResponse } from "next/server";
import { db } from "@/db";
import { settings } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSessionUser } from "@/lib/auth/session";

const SETTING_KEYS = [
  "clinic_name",
  "clinic_phone",
  "clinic_email",
  "clinic_address",
] as const;

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await db.select().from(settings);
  const result: Record<string, string> = {};
  for (const key of SETTING_KEYS) {
    result[key] = rows.find((r) => r.key === key)?.value ?? "";
  }
  return NextResponse.json(result);
}

export async function PUT(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { clinic_name, clinic_phone, clinic_email, clinic_address } = body as {
      clinic_name?: string;
      clinic_phone?: string;
      clinic_email?: string;
      clinic_address?: string;
    };

    const updates = [
      { key: "clinic_name", value: clinic_name },
      { key: "clinic_phone", value: clinic_phone },
      { key: "clinic_email", value: clinic_email },
      { key: "clinic_address", value: clinic_address },
    ];

    for (const { key, value } of updates) {
      if (value === undefined) continue;
      await db
        .insert(settings)
        .values({ key, value: value.trim() })
        .onConflictDoUpdate({
          target: settings.key,
          set: { value: value.trim(), updatedAt: new Date() },
        });
    }

    const rows = await db.select().from(settings);
    const result: Record<string, string> = {};
    for (const key of SETTING_KEYS) {
      result[key] = rows.find((r) => r.key === key)?.value ?? "";
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Update settings error:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
