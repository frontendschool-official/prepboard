import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect, forbidden } from "next/navigation";
import { decode } from "./session";

// The Data Access Layer: the ONE place that decides who the user is.
export const getCurrentUser = cache(async () => {
  const token = (await cookies()).get("session")?.value;
  await connection(); // checking expiry needs the current time: request time only
  return decode(token);
});

export const verifySession = cache(async () => {
  const session = await getCurrentUser();
  if (!session) redirect("/login");
  return session;
});

export async function requireAdmin() {
  const session = await verifySession();
  if (session.role !== "admin") forbidden(); // 403
  return session;
}
