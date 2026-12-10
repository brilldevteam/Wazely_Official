import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";

import { Icon, type IconName } from "@/components/admin/ui";
import { LoginForm } from "@/components/admin/login-form";
import { getSession } from "@/lib/auth/session";
import { isDatabaseConfigured } from "@/lib/db/pool";

export const metadata: Metadata = { title: "Sign in" };

const points: { icon: IconName; title: string; text: string }[] = [
  { icon: "zap", title: "Publish in one click", text: "Posts go live on wazely.io the moment you publish." },
  { icon: "globe", title: "English and Arabic", text: "Write in both languages and link translations for search." },
  { icon: "shield", title: "Private and secure", text: "Protected sign-in with automatic lockout on repeated failures." },
];

export default async function LoginPage() {
  if (isDatabaseConfigured && (await getSession())) redirect("/admin");

  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <section className="relative hidden overflow-hidden bg-[#0b1527] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-24 size-[480px] rounded-full bg-cyan-500/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-20 size-[420px] rounded-full bg-fuchsia-500/15 blur-[110px]"
        />
        <Image src="/wazely-logo.svg" alt="Wazely" width={140} height={28} priority className="relative h-7 w-auto self-start brightness-0 invert" />
        <div className="relative max-w-md">
          <h2 className="text-4xl font-semibold tracking-[-.03em] text-balance">
            Your blog, one place to write and publish.
          </h2>
          <ul className="mt-10 space-y-6">
            {points.map((point) => (
              <li key={point.title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10 text-cyan-300">
                  <Icon name={point.icon} className="size-5" />
                </span>
                <div>
                  <p className="font-medium">{point.title}</p>
                  <p className="mt-0.5 text-sm text-slate-400">{point.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-slate-500">© Wazely. Authorised administrators only.</p>
      </section>

      <section className="flex items-center justify-center bg-slate-50 px-5 py-12">
        <div className="w-full max-w-sm">
          <Image src="/wazely-logo.svg" alt="Wazely" width={130} height={26} className="mb-10 h-6 w-auto lg:hidden" />
          <h1 className="text-2xl font-semibold tracking-[-.02em] text-slate-900">Welcome back</h1>
          <p className="mt-1.5 text-sm text-slate-500">Sign in to manage blog articles.</p>
          <div className="mt-8">
            {isDatabaseConfigured ? (
              <LoginForm />
            ) : (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
                The database is not configured (DATABASE_URL).
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
