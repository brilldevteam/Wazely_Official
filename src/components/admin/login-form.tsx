"use client";

import { useActionState } from "react";

import { loginAction, type FormState } from "@/app/admin/actions";

import { PasswordInput } from "./password-input";
import { Field, inputClass, Notice, primaryButton } from "./ui";

const initial: FormState = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initial);

  return (
    <form action={action} className="space-y-5">
      {state.error ? <Notice tone="error">{state.error}</Notice> : null}
      <Field label="Email" htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="username"
          autoFocus
          className={inputClass}
        />
      </Field>
      <Field label="Password" htmlFor="password">
        <PasswordInput
          id="password"
          name="password"
          required
          maxLength={128}
          autoComplete="current-password"
        />
      </Field>
      <button type="submit" disabled={pending} className={`${primaryButton} h-11 w-full`}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
