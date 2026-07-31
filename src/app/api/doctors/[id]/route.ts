import { NextResponse } from "next/server";
import { db } from "@/db";
import { doctors } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSessionUser } from "@/lib/auth/session";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const doctorId = parseInt(id, 10);
  if (isNaN(doctorId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const [doctor] = await db
    .select()
    .from(doctors)
    .where(eq(doctors.id, doctorId))
    .limit(1);

  if (!doctor) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(doctor);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const doctorId = parseInt(id, 10);
  if (isNaN(doctorId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const { name, specialty, experience, education, rating, reviews, photoUrl, color } =
      body as Record<string, unknown>;

    const [updated] = await db
      .update(doctors)
      .set({
        ...(name !== undefined && { name: String(name).trim() }),
        ...(specialty !== undefined && { specialty: String(specialty).trim() }),
        ...(experience !== undefined && { experience: String(experience).trim() || null }),
        ...(education !== undefined && { education: String(education).trim() || null }),
        ...(rating !== undefined && { rating: Number(rating) }),
        ...(reviews !== undefined && { reviews: Number(reviews) }),
        ...(photoUrl !== undefined && { photoUrl: String(photoUrl).trim() || null }),
        ...(color !== undefined && { color: String(color).trim() }),
        updatedAt: new Date(),
      })
      .where(eq(doctors.id, doctorId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update doctor error:", error);
    return NextResponse.json({ error: "Failed to update doctor" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const doctorId = parseInt(id, 10);
  if (isNaN(doctorId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const [deleted] = await db
    .delete(doctors)
    .where(eq(doctors.id, doctorId))
    .returning();

  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
