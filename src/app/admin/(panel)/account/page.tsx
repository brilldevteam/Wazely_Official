import type { Metadata } from "next";

import { PasswordForm } from "@/components/admin/password-form";
import { card, PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/dal";

export const metadata: Metadata = { title: "Account" };

export default async function AccountPage() {
  const admin = await requireAdmin();
  return (
    <div className="max-w-2xl">
      <PageHeader title="Account" description="Your sign-in details and password." />

      <section className={`${card} mt-8 p-6`}>
        <h2 className="text-base font-semibold text-slate-900">Profile</h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-slate-500">Name</dt>
            <dd className="mt-0.5 font-medium text-slate-900">{admin.name || "—"}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Email</dt>
            <dd className="mt-0.5 font-medium break-all text-slate-900">{admin.email}</dd>
          </div>
        </dl>
      </section>

      <section className={`${card} mt-6 p-6`}>
        <h2 className="text-base font-semibold text-slate-900">Change password</h2>
        <p className="mt-1 text-sm text-slate-500">
          Use at least 12 characters; a phrase of several words is ideal. Other devices are signed out when you change it.
        </p>
        <div className="mt-6 max-w-md">
          <PasswordForm />
        </div>
      </section>
    </div>
  );
}
