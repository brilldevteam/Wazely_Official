"use client";

import { useActionState } from "react";

import { changePasswordAction, type FormState } from "@/app/admin/actions";

import { PasswordInput } from "./password-input";
import { Field, Notice, primaryButton } from "./ui";

const initial: FormState = {};

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePasswordAction, initial);

  return (
    <form action={action} className="space-y-5">
      {state.error ? <Notice tone="error">{state.error}</Notice> : null}
      {state.message ? <Notice tone="success">{state.message}</Notice> : null}
      <Field label="Current password" htmlFor="currentPassword">
        <PasswordInput id="currentPassword" name="currentPassword" required maxLength={128} autoComplete="current-password" />
      </Field>
      <Field label="New password" htmlFor="newPassword">
        <PasswordInput id="newPassword" name="newPassword" required minLength={12} maxLength={128} autoComplete="new-password" />
      </Field>
      <Field label="Repeat new password" htmlFor="confirmPassword">
        <PasswordInput id="confirmPassword" name="confirmPassword" required minLength={12} maxLength={128} autoComplete="new-password" />
      </Field>
      <button type="submit" disabled={pending} className={primaryButton}>
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}
