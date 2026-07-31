import { NextResponse } from "next/server";
import { db } from "@/db";
import { appointments, doctors, testimonials } from "@/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { getSessionUser } from "@/lib/auth/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [appointmentCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(appointments);

  const [pendingCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(appointments)
    .where(eq(appointments.status, "pending"));

  const [doctorCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(doctors);

  const [testimonialCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(testimonials);

  const recentAppointments = await db
    .select()
    .from(appointments)
    .orderBy(desc(appointments.createdAt))
    .limit(10);

  return NextResponse.json({
    stats: {
      totalAppointments: appointmentCount?.count ?? 0,
      pendingAppointments: pendingCount?.count ?? 0,
      totalDoctors: doctorCount?.count ?? 0,
      totalTestimonials: testimonialCount?.count ?? 0,
    },
    recentAppointments,
  });
}
