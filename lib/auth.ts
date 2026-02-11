import { hash, compare } from "bcryptjs";
import { SignJWT, jwtVerify, type JWTPayload } from "jose";

export const SESSION_COOKIE = "pulsepass_session";

type SessionPayload = JWTPayload & {
  userId: string;
  role: "CUSTOMER" | "ADMIN";
};

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return "change-this-secret-in-production";
  }

  return secret;
}

const secret = new TextEncoder().encode(getJwtSecret());

export async function hashPassword(password: string) {
  return hash(password, 12);
}

export async function verifyPassword(password: string, passwordHash: string) {
  return compare(password, passwordHash);
}

export async function createSessionToken(payload: {
  userId: string;
  role: "CUSTOMER" | "ADMIN";
}) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify<SessionPayload>(token, secret);
    return payload;
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
};

