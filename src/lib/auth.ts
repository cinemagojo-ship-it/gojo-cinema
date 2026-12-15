import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "gojo_admin_session";

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "gojo-cinema-local-dev-secret-change-in-production"
  );
}

export function getAdminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME || "himanshu1204",
    password: process.env.ADMIN_PASSWORD || "himanshu@123",
  };
}

export function verifyCredentials(username: string, password: string): boolean {
  const expected = getAdminCredentials();
  const userMatch =
    username.trim().length === expected.username.length &&
    crypto.timingSafeEqual(
      Buffer.from(username.trim()),
      Buffer.from(expected.username)
    );
  const passMatch =
    password.length === expected.password.length &&
    crypto.timingSafeEqual(Buffer.from(password), Buffer.from(expected.password));
  return userMatch && passMatch;
}

export function signSessionToken(username: string): string {
  const payload = JSON.stringify({
    u: username,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  });
  const encoded = Buffer.from(payload).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): { username: string } | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");

  if (sig.length !== expectedSig.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf-8")) as {
      u: string;
      exp: number;
    };
    if (!parsed.u || typeof parsed.exp !== "number" || Date.now() > parsed.exp) {
      return null;
    }
    return { username: parsed.u };
  } catch {
    return null;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token) !== null;
}
