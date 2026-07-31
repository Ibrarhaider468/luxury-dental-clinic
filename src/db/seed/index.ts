import "../load-env";
import { db } from "../index";
import {
  adminUsers,
  doctors,
  testimonials,
  settings,
} from "../schema";
import { hashPassword } from "@/lib/auth/password";
import { eq } from "drizzle-orm";

const seedDoctors = [
  {
    name: "Dr. Sarah Mitchell",
    specialty: "Cosmetic Dentistry & Smile Design",
    experience: "18 years",
    education: "Harvard School of Dental Medicine",
    rating: 4.9,
    reviews: 342,
    photoUrl: "",
    color: "from-rose-400 to-pink-500",
  },
  {
    name: "Dr. James Chen",
    specialty: "Oral Surgery & Dental Implants",
    experience: "15 years",
    education: "UCLA School of Dentistry",
    rating: 4.95,
    reviews: 287,
    photoUrl: "",
    color: "from-blue-400 to-cyan-500",
  },
  {
    name: "Dr. Emily Rodriguez",
    specialty: "Orthodontics & Aligner Therapy",
    experience: "12 years",
    education: "Columbia University College of Dentistry",
    rating: 4.85,
    reviews: 198,
    photoUrl: "",
    color: "from-purple-400 to-violet-500",
  },
  {
    name: "Dr. Michael Park",
    specialty: "Pediatric Dentistry",
    experience: "14 years",
    education: "NYU College of Dentistry",
    rating: 4.92,
    reviews: 256,
    photoUrl: "",
    color: "from-emerald-400 to-teal-500",
  },
];

const seedTestimonials = [
  {
    name: "Amanda Thompson",
    role: "Business Executive",
    avatar: "AT",
    rating: 5,
    text: "LuxeDental transformed my smile completely! The team is incredibly professional and made me feel at ease from day one. My confidence has skyrocketed. Best decision I ever made!",
    treatment: "Full Smile Makeover",
    sortOrder: 0,
  },
  {
    name: "Robert Martinez",
    role: "Software Engineer",
    avatar: "RM",
    rating: 5,
    text: "I was terrified of dentists, but Dr. Chen changed my perception completely. The pain-free implant procedure was like magic. I can eat anything now without worry.",
    treatment: "Dental Implants",
    sortOrder: 1,
  },
  {
    name: "Jennifer Lee",
    role: "Marketing Director",
    avatar: "JL",
    rating: 5,
    text: "The attention to detail at LuxeDental is unmatched. From the luxurious waiting area to the state-of-the-art equipment, every aspect of my experience was exceptional.",
    treatment: "Teeth Whitening",
    sortOrder: 2,
  },
  {
    name: "David Wilson",
    role: "Fitness Trainer",
    avatar: "DW",
    rating: 5,
    text: "My kids actually look forward to their dental visits now! Dr. Park is amazing with children. The clinic environment is so welcoming that my family loves coming here.",
    treatment: "Children's Dentistry",
    sortOrder: 3,
  },
];

const seedSettings = [
  { key: "clinic_name", value: "LuxeDental" },
  { key: "clinic_phone", value: "(555) 123-4567" },
  { key: "clinic_email", value: "hello@luxedental.com" },
  {
    key: "clinic_address",
    value: "123 Luxury Dental Boulevard, Beverly Hills, CA 90210",
  },
];

async function seed() {
  console.log("Seeding database...");

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@luxedental.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";
  const adminName = process.env.ADMIN_NAME ?? "Admin";

  const existingAdmin = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, adminEmail))
    .limit(1);

  if (existingAdmin.length === 0) {
    const passwordHash = await hashPassword(adminPassword);
    await db.insert(adminUsers).values({
      email: adminEmail,
      passwordHash,
      name: adminName,
    });
    console.log(`Created admin user: ${adminEmail}`);
  } else {
    console.log(`Admin user already exists: ${adminEmail}`);
  }

  const existingDoctors = await db.select().from(doctors).limit(1);
  if (existingDoctors.length === 0) {
    await db.insert(doctors).values(seedDoctors);
    console.log(`Seeded ${seedDoctors.length} doctors`);
  } else {
    console.log("Doctors already seeded, skipping");
  }

  const existingTestimonials = await db.select().from(testimonials).limit(1);
  if (existingTestimonials.length === 0) {
    await db.insert(testimonials).values(seedTestimonials);
    console.log(`Seeded ${seedTestimonials.length} testimonials`);
  } else {
    console.log("Testimonials already seeded, skipping");
  }

  for (const setting of seedSettings) {
    await db
      .insert(settings)
      .values(setting)
      .onConflictDoUpdate({
        target: settings.key,
        set: { value: setting.value, updatedAt: new Date() },
      });
  }
  console.log("Settings seeded");

  console.log("Seed complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
