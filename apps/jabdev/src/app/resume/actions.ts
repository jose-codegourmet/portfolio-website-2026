"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { checkPassword, RESUME_COOKIE, unlockToken } from "@/lib/resume-auth";

export type GateState = { error: string | null };

export async function unlock(_prev: GateState, form: FormData): Promise<GateState> {
  const input = String(form.get("password") ?? "");
  if (!checkPassword(input)) return { error: "That's not it. Try again." };
  (await cookies()).set(RESUME_COOKIE, unlockToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/resume",
    maxAge: 60 * 60 * 24 * 30,
  });
  revalidatePath("/resume");
  return { error: null };
}

export async function lock() {
  (await cookies()).delete({ name: RESUME_COOKIE, path: "/resume" });
  revalidatePath("/resume");
}
