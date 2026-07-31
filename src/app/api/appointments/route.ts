import { NextResponse } from "next/server";
import { db } from "@/db";
import { appointments } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { getSessionUser } from "@/lib/auth/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const rows =
    status && status !== "all"
      ? await db
          .select()
          .from(appointments)
          .where(eq(appointments.status, status))
          .orderBy(desc(appointments.createdAt))
      : await db
          .select()
          .from(appointments)
          .orderBy(desc(appointments.createdAt));
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, treatment, date, time, message } = body as {
      name?: string;
      email?: string;
      phone?: string;
      treatment?: string;
      date?: string;
      time?: string;
      message?: string;
    };

    if (!name?.trim() || !email?.trim() || !phone?.trim() || !treatment || !date || !time) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const [appointment] = await db
      .insert(appointments)
      .values({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        treatment,
        date,
        time,
        message: message?.trim() || null,
        status: "pending",
      })
      .returning();

    return NextResponse.json(appointment, { status: 201 });
  } catch (error) {
    console.error("Create appointment error:", error);
    return NextResponse.json(
      { error: "Failed to create appointment" },
      { status: 500 }
    );
  }
}
