"use server";

import { z } from "zod";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { checkPassword } from "@/lib/users";
import { encode } from "@/lib/session";

const Input = z.object({ user: z.string().min(1), password: z.string().min(1), next: z.string().startsWith("/").default("/") });

export async function login(_prev: { error?: string; user?: string }, formData: FormData): Promise<{ error?: string; user?: string }> {
  const parsed = Input.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Enter your username and password." };
  const found = checkPassword(parsed.data.user, parsed.data.password);
  if (!found) return { error: "Wrong username or password.", user: parsed.data.user }; // keep the username (React resets the form)
  (await cookies()).set("session", encode({ ...found, exp: Date.now() + 7 * 864e5 }), {
    httpOnly: true, // JavaScript can't read it, so an XSS bug can't steal it
    secure: process.env.NODE_ENV === "production" && process.env.INSECURE_COOKIES !== "1",
    sameSite: "lax", // not sent on cross-site POSTs
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
  // A display-only cookie for the static marketing badge (EP 9). Never used for auth.
  (await cookies()).set("name", found.user, { sameSite: "lax", path: "/", maxAge: 7 * 24 * 60 * 60 });
  redirect(safeNext(parsed.data.next));
}

// Only allow same-origin paths. "/\\evil.com" and "//evil.com" are other sites to a browser.
function safeNext(next: string) {
  const base = "http://prepboard.local";
  const url = new URL(next, base);
  return url.origin === base ? url.pathname + url.search : "/";
}

export async function logout() {
  (await cookies()).delete("session");
  (await cookies()).delete("name");
  redirect("/");
}
