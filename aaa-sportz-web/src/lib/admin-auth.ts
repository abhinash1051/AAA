import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Single-password admin login. Set ADMIN_PASSWORD (and optionally ADMIN_SECRET)
 * in the environment. The session is a signed, http-only cookie valid for 7 days.
 */

export const ADMIN_COOKIE = "aaa_admin";
export const SESSION_SECONDS = 60 * 60 * 24 * 7;

export const adminEnabled = () => Boolean(process.env.ADMIN_PASSWORD);

const secret = () => process.env.ADMIN_SECRET || `aaa-admin::${process.env.ADMIN_PASSWORD ?? ""}`;
const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");
const sha = (s: string) => createHash("sha256").update(s).digest();

export function checkPassword(input: string) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real) return false;
  return timingSafeEqual(sha(input), sha(real));
}

export function createSession() {
  const exp = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  return `${exp}.${sign(exp)}`;
}

export function verifySession(token: string | undefined) {
  if (!token || !adminEnabled()) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) * 1000 < Date.now()) return false;
  const good = Buffer.from(sign(exp));
  const got = Buffer.from(sig);
  return good.length === got.length && timingSafeEqual(good, got);
}

export async function isAdmin() {
  const jar = await cookies();
  return verifySession(jar.get(ADMIN_COOKIE)?.value);
}
