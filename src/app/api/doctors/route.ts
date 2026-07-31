import { NextResponse } from "next/server";
import { db } from "@/db";
import { doctors } from "@/db/schema";
import { asc } from "drizzle-orm";
import { getSessionUser } from "@/lib/auth/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await db.select().from(doctors).orderBy(asc(doctors.id));
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, specialty, experience, education, rating, reviews, photoUrl, color } =
      body as {
        name?: string;
        specialty?: string;
        experience?: string;
        education?: string;
        rating?: number;
        reviews?: number;
        photoUrl?: string;
        color?: string;
      };

    if (!name?.trim() || !specialty?.trim()) {
      return NextResponse.json(
        { error: "Name and specialty are required" },
        { status: 400 }
      );
    }

    const [doctor] = await db
      .insert(doctors)
      .values({
        name: name.trim(),
        specialty: specialty.trim(),
        experience: experience?.trim() || null,
        education: education?.trim() || null,
        rating: rating ?? 5,
        reviews: reviews ?? 0,
        photoUrl: photoUrl?.trim() || null,
        color: color?.trim() || "from-blue-400 to-cyan-500",
      })
      .returning();

    return NextResponse.json(doctor, { status: 201 });
  } catch (error) {
    console.error("Create doctor error:", error);
    return NextResponse.json({ error: "Failed to create doctor" }, { status: 500 });
  }
}
