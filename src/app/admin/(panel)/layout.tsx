import Image from "next/image";
import type { ReactNode } from "react";

import { logoutAction } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin/admin-nav";
import { Icon } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/dal";

/** Every page in this group requires a valid session; pages re-check it themselves too. */
export default async function PanelLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  const initial = (admin.email[0] ?? "A").toUpperCase();

  const brand = (
    <span className="flex items-center gap-2.5">
      <Image src="/wazely-logo.svg" alt="Wazely" width={110} height={22} className="h-[22px] w-auto brightness-0 invert" />
      <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-slate-200 uppercase">
        Admin
      </span>
    </span>
  );

  const footer = (
    <div className="space-y-3">
      <a
        href="/blog"
        target="_blank"
        rel="noopener"
        className="flex h-9 items-center gap-3 rounded-lg px-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
      >
        <Icon name="external" className="size-4" />
        View blog
      </a>
      <div className="flex items-center gap-3 rounded-lg bg-white/5 p-2.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cyan-500/20 text-sm font-semibold text-cyan-200">
          {initial}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-white">{admin.name || "Admin"}</p>
          <p className="truncate text-xs text-slate-400">{admin.email}</p>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            title="Sign out"
            aria-label="Sign out"
            className="grid size-9 place-items-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <Icon name="logout" className="size-4" />
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <AdminShell brand={brand} footer={footer}>
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 lg:py-10">{children}</main>
    </AdminShell>
  );
}
