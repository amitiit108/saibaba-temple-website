import "server-only";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import {
  addCmsUser, cmsAccountsConfigured, createCmsSession, deleteCmsSession,
  findCmsUser, findCmsUserById, recordLoginFailure, sessionIdentity,
} from "./cms-users";

const derive = promisify(scrypt);
const cookieName = "ssst-cms-workspace";
const legacyCookieName = "ssst-cms-session";
const sessionSeconds = 8 * 60 * 60;

export function validCmsPassword(password: string) {
  return password.length >= 12 && password.length <= 128;
}

export function validCmsEmail(email: string) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function hashCmsPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const key = await derive(password, salt, 64) as Buffer;
  return `${salt}:${key.toString("hex")}`;
}

export async function checkCmsPassword(password: string, hash?: string) {
  const [salt, stored] = (hash ?? "").split(":");
  const key = await derive(password, salt || "ssst-cms-unused-salt", 64) as Buffer;
  return Boolean(stored && /^[a-f0-9]{128}$/.test(stored) && timingSafeEqual(key, Buffer.from(stored, "hex")));
}

function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function signInNewsAdmin(email: string, password: string) {
  if (!cmsAccountsConfigured() || !validCmsEmail(email) || !validCmsPassword(password)) return false;
  let user = await findCmsUser(email);
  const ownerEmail = process.env.CMS_OWNER_EMAIL?.trim().toLowerCase();
  const ownerPassword = process.env.CMS_OWNER_PASSWORD;
  if (!user && ownerEmail === email && ownerPassword && validCmsPassword(ownerPassword) && !await findCmsUserById("owner")) {
    const expected = createHash("sha256").update(ownerPassword).digest();
    const supplied = createHash("sha256").update(password).digest();
    if (timingSafeEqual(expected, supplied)) {
      await addCmsUser("owner", email, "CMS Owner", "owner", await hashCmsPassword(password));
      user = await findCmsUser(email);
    }
  }

  const matches = await checkCmsPassword(password, user?.password_hash);
  if (!user?.active || Number(user.locked_until) > Date.now()) return false;
  if (!matches) {
    await recordLoginFailure(user);
    return false;
  }
  const token = randomBytes(32).toString("hex");
  await createCmsSession(tokenHash(token), user, Date.now() + sessionSeconds * 1000);
  const jar = await cookies();
  jar.set(cookieName, token, cookieOptions(sessionSeconds));
  jar.set(legacyCookieName, "", { ...cookieOptions(0), path: "/admin/news" });
  return true;
}

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" as const,
    path: "/admin", maxAge,
  };
}

export async function getCmsUser() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value ?? jar.get(legacyCookieName)?.value;
  if (!cmsAccountsConfigured() || !token || !/^[a-f0-9]{64}$/.test(token)) return undefined;
  return sessionIdentity(tokenHash(token));
}

export async function clearNewsAdmin() {
  const jar = await cookies();
  if (cmsAccountsConfigured()) {
    for (const name of [cookieName, legacyCookieName]) {
      const token = jar.get(name)?.value;
      if (token && /^[0-9a-f]{64}$/.test(token)) await deleteCmsSession(tokenHash(token));
    }
  }
  jar.set(cookieName, "", cookieOptions(0));
  jar.set(legacyCookieName, "", { ...cookieOptions(0), path: "/admin/news" });
}
