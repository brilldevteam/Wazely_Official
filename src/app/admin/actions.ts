"use server";

import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth/dal";
import {
  getDummyHash,
  hashPassword,
  validateNewPassword,
  verifyPassword,
} from "@/lib/auth/password";
import {
  clearEmailFailures,
  isLoginBlocked,
  recordLoginFailure,
} from "@/lib/auth/rate-limit";
import {
  createSession,
  destroyOtherSessions,
  destroySession,
  getClientIp,
  purgeExpired,
} from "@/lib/auth/session";
import { deletePost, getAdminPost, savePost } from "@/lib/blog/admin-posts";
import { uuidPattern } from "@/lib/blog/config";
import { revalidateBlog } from "@/lib/blog/revalidate";
import { parsePostForm, type FieldErrors } from "@/lib/blog/validate";
import { query } from "@/lib/db/pool";

export type FormState = { error?: string; message?: string; fieldErrors?: FieldErrors };

function field(form: FormData, name: string, max: number): string {
  const value = form.get(name);
  return typeof value === "string" ? value.slice(0, max + 1) : "";
}

/* ------------------------------------------------------------------ */
/* Sign in / out                                                       */
/* ------------------------------------------------------------------ */

const GENERIC_LOGIN_ERROR = "Incorrect email or password.";

export async function loginAction(_prev: FormState, form: FormData): Promise<FormState> {
  const email = field(form, "email", 254).trim().toLowerCase();
  const password = field(form, "password", 128);
  const ip = await getClientIp();

  if (!email || !password || email.length > 254 || password.length > 128) {
    return { error: GENERIC_LOGIN_ERROR };
  }

  if (await isLoginBlocked(email, ip)) {
    return { error: "Too many failed attempts. Please wait 15 minutes and try again." };
  }

  const users = await query<{ id: string; password_hash: string; disabled: boolean }>(
    `SELECT id, password_hash, disabled FROM admin_users WHERE email = $1`,
    [email],
  );
  const user = users[0];

  // Always run one password check, even for an unknown email, so the response
  // time does not reveal which emails exist.
  const passwordOk = await verifyPassword(password, user?.password_hash ?? (await getDummyHash()));

  if (!user || user.disabled || !passwordOk) {
    await recordLoginFailure(email, ip);
    return { error: GENERIC_LOGIN_ERROR };
  }

  await clearEmailFailures(email);
  await createSession(user.id); // a brand-new token on every sign-in
  await purgeExpired();
  // Fixed destination: never redirect to a URL taken from the request.
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}

/* ------------------------------------------------------------------ */
/* Account                                                             */
/* ------------------------------------------------------------------ */

export async function changePasswordAction(
  _prev: FormState,
  form: FormData,
): Promise<FormState> {
  const session = await requireAdmin();
  const current = field(form, "currentPassword", 128);
  const next = field(form, "newPassword", 128);
  const confirm = field(form, "confirmPassword", 128);

  if (next !== confirm) return { error: "The new passwords do not match." };
  const weak = validateNewPassword(next, session.email);
  if (weak) return { error: weak };

  const ip = await getClientIp();
  if (await isLoginBlocked(session.email, ip)) {
    return { error: "Too many failed attempts. Please wait 15 minutes and try again." };
  }

  const rows = await query<{ password_hash: string }>(
    `SELECT password_hash FROM admin_users WHERE id = $1`,
    [session.id],
  );
  if (!rows[0] || !(await verifyPassword(current, rows[0].password_hash))) {
    await recordLoginFailure(session.email, ip);
    return { error: "The current password is incorrect." };
  }

  await query(
    `UPDATE admin_users SET password_hash = $2, password_changed_at = now() WHERE id = $1`,
    [session.id, await hashPassword(next)],
  );
  // Anyone else signed in with the old password is signed out.
  await destroyOtherSessions(session.id, session.tokenHash);
  return { message: "Password changed. Other devices were signed out." };
}

/* ------------------------------------------------------------------ */
/* Posts                                                               */
/* ------------------------------------------------------------------ */

export async function savePostAction(_prev: FormState, form: FormData): Promise<FormState> {
  const session = await requireAdmin();

  const parsed = parsePostForm(form);
  if (!parsed.ok) {
    return { error: "Please fix the highlighted fields.", fieldErrors: parsed.errors };
  }

  const result = await savePost(parsed.value, session.id);
  if (!result.ok) {
    return {
      error: result.error,
      fieldErrors: result.field ? { [result.field]: result.error } : undefined,
    };
  }

  await revalidateBlog(
    result.previous ? [result.previous] : [],
  );
  redirect(`/admin/posts/${result.id}?saved=${parsed.value.intent}`);
}

export async function deletePostAction(form: FormData): Promise<void> {
  await requireAdmin();
  const id = field(form, "id", 36);
  if (!uuidPattern.test(id)) redirect("/admin");

  const existing = await getAdminPost(id);
  await deletePost(id);
  await revalidateBlog(existing ? [{ language: existing.language, slug: existing.slug }] : []);
  redirect("/admin?deleted=1");
}
