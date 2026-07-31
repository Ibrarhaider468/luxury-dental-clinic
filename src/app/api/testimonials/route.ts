import { NextResponse } from "next/server";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { asc } from "drizzle-orm";
import { getSessionUser } from "@/lib/auth/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await db
    .select()
    .from(testimonials)
    .orderBy(asc(testimonials.sortOrder), asc(testimonials.id));
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, role, avatar, rating, text, treatment, sortOrder } = body as {
      name?: string;
      role?: string;
      avatar?: string;
      rating?: number;
      text?: string;
      treatment?: string;
      sortOrder?: number;
    };

    if (!name?.trim() || !text?.trim()) {
      return NextResponse.json(
        { error: "Name and text are required" },
        { status: 400 }
      );
    }

    const [testimonial] = await db
      .insert(testimonials)
      .values({
        name: name.trim(),
        role: role?.trim() || null,
        avatar: avatar?.trim() || name.trim().slice(0, 2).toUpperCase(),
        rating: rating ?? 5,
        text: text.trim(),
        treatment: treatment?.trim() || null,
        sortOrder: sortOrder ?? 0,
      })
      .returning();

    return NextResponse.json(testimonial, { status: 201 });
  } catch (error) {
    console.error("Create testimonial error:", error);
    return NextResponse.json(
      { error: "Failed to create testimonial" },
      { status: 500 }
    );
  }
}
