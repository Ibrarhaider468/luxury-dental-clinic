import { cookies } from "next/headers";
import crypto from "crypto";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { eq } from "drizzle-orm";

export const SESSION_COOKIE = "luxedental_admin_session";
export const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET is required");
  }
  return secret;
}

interface SessionPayload {
  userId: number;
  exp: number;
}

export function createSessionToken(userId: number): string {
  const payload: SessionPayload = {
    userId,
    exp: Date.now() + SESSION_DURATION_MS,
  };
  const payloadStr = JSON.stringify(payload);
  const signature = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadStr)
    .digest("hex");
  return Buffer.from(`${payloadStr}.${signature}`).toString("base64url");
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const lastDot = decoded.lastIndexOf(".");
    if (lastDot === -1) return null;

    const payloadStr = decoded.slice(0, lastDot);
    const signature = decoded.slice(lastDot + 1);

    const expected = crypto
      .createHmac("sha256", getSessionSecret())
      .update(payloadStr)
      .digest("hex");

    if (signature.length !== expected.length) return null;
    if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
      return null;
    }

    const payload = JSON.parse(payloadStr) as SessionPayload;
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const payload = verifySessionToken(token);
  if (!payload) return null;

  const [user] = await db
    .select({
      id: adminUsers.id,
      email: adminUsers.email,
      name: adminUsers.name,
    })
    .from(adminUsers)
    .where(eq(adminUsers.id, payload.userId))
    .limit(1);

  return user ?? null;
}

export async function setSessionCookie(userId: number) {
  const token = createSessionToken(userId);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_MS / 1000,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
