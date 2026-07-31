const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

interface SessionPayload {
  userId: number;
  exp: number;
}

function getSessionSecret(): string {
  return process.env.SESSION_SECRET ?? "";
}

function base64UrlDecode(str: string): string {
  const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = base64.length % 4;
  const padded = pad ? base64 + "=".repeat(4 - pad) : base64;
  return atob(padded);
}

function decodeToken(token: string): { payloadStr: string; signature: string } | null {
  try {
    const decoded = base64UrlDecode(token);
    const lastDot = decoded.lastIndexOf(".");
    if (lastDot === -1) return null;
    return {
      payloadStr: decoded.slice(0, lastDot),
      signature: decoded.slice(lastDot + 1),
    };
  } catch {
    return null;
  }
}

async function signPayload(payloadStr: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(payloadStr));
  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifySessionTokenEdge(
  token: string
): Promise<SessionPayload | null> {
  const secret = getSessionSecret();
  if (!secret) return null;

  const parts = decodeToken(token);
  if (!parts) return null;

  const expected = await signPayload(parts.payloadStr, secret);
  if (parts.signature.length !== expected.length) return null;

  let match = true;
  for (let i = 0; i < expected.length; i++) {
    if (parts.signature[i] !== expected[i]) match = false;
  }
  if (!match) return null;

  try {
    const payload = JSON.parse(parts.payloadStr) as SessionPayload;
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export const SESSION_COOKIE = "luxedental_admin_session";

export function getSessionFromRequest(request: Request) {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;

  const cookies = cookieHeader.split(";").reduce(
    (acc, part) => {
      const [key, ...rest] = part.trim().split("=");
      if (key) acc[key.trim()] = rest.join("=");
      return acc;
    },
    {} as Record<string, string>
  );

  const token = cookies[SESSION_COOKIE];
  if (!token) return null;

  try {
    return decodeURIComponent(token);
  } catch {
    return token;
  }
}

export { SESSION_DURATION_MS };
export type { SessionPayload };
