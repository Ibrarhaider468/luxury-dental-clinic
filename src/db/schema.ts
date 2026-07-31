import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  integer,
  real,
} from "drizzle-orm/pg-core";

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }).notNull().default("Admin"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const doctors = pgTable("doctors", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  specialty: varchar("specialty", { length: 255 }).notNull(),
  experience: varchar("experience", { length: 100 }),
  education: varchar("education", { length: 255 }),
  rating: real("rating").default(5),
  reviews: integer("reviews").default(0),
  photoUrl: varchar("photo_url", { length: 500 }),
  color: varchar("color", { length: 100 }).default("from-blue-400 to-cyan-500"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  role: varchar("role", { length: 255 }),
  avatar: varchar("avatar", { length: 10 }),
  rating: integer("rating").default(5),
  text: text("text").notNull(),
  treatment: varchar("treatment", { length: 255 }),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }).notNull(),
  treatment: varchar("treatment", { length: 255 }).notNull(),
  date: varchar("date", { length: 20 }).notNull(),
  time: varchar("time", { length: 20 }).notNull(),
  message: text("message"),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const settings = pgTable("settings", {
  id: serial("id").primaryKey(),
  key: varchar("key", { length: 100 }).notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type AdminUser = typeof adminUsers.$inferSelect;
export type Doctor = typeof doctors.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;
export type Appointment = typeof appointments.$inferSelect;
export type Setting = typeof settings.$inferSelect;

export type NewDoctor = typeof doctors.$inferInsert;
export type NewTestimonial = typeof testimonials.$inferInsert;
export type NewAppointment = typeof appointments.$inferInsert;
