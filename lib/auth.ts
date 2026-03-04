import crypto from "node:crypto";
import { cookies } from "next/headers";
import { env } from "./env";

const COOKIE_NAME = "fwv_admin_session";

function sign(value: string) {
  return crypto.createHmac("sha256", env.ADMIN_SESSION_SECRET).update(value).digest("hex");
}

export function createAdminSession() {
  const value = `admin:${Date.now()}`;
  const signature = sign(value);
  cookies().set(COOKIE_NAME, `${value}.${signature}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8
  });
}

export function clearAdminSession() {
  cookies().delete(COOKIE_NAME);
}

export function isAdminAuthenticated() {
  const raw = cookies().get(COOKIE_NAME)?.value;
  if (!raw) return false;
  const [value, signature] = raw.split(".");
  if (!value || !signature) return false;
  return sign(value) === signature;
}
