import { createHash } from "node:crypto";
import { cookies } from "next/headers";

/* A light gate, not real auth: it keeps the resume builder out of casual reach and out of the
   client bundle. Set RESUME_PASSWORD to change the password without touching the code. */
const sha = (s: string) => createHash("sha256").update(s).digest("hex");

/** sha256 of the password, so the plain text is not in the repo. */
const PASS_HASH = process.env.RESUME_PASSWORD
  ? sha(process.env.RESUME_PASSWORD)
  : "89f830d7e6e8241469f7ba6df10c613789ba897a085d2c2d8238ebb69b7a6344";

export const RESUME_COOKIE = "jab_resume";
const TOKEN = sha(`jab-resume:${PASS_HASH}`);

export const checkPassword = (input: string) => sha(input) === PASS_HASH;
export const unlockToken = () => TOKEN;

export async function isUnlocked() {
  return (await cookies()).get(RESUME_COOKIE)?.value === TOKEN;
}
