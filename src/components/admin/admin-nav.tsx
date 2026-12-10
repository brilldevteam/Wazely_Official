"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

import { Icon, type IconName } from "./ui";

const items: { href: string; label: string; icon: IconName; match: (path: string) => boolean }[] = [
  { href: "/admin", label: "Posts", icon: "posts", match: (p) => p === "/admin" || (p.startsWith("/admin/posts/") && p !== "/admin/posts/new") },
  { href: "/admin/posts/new", label: "New post", icon: "plus", match: (p) => p === "/admin/posts/new" },
  { href: "/admin/account", label: "Account", icon: "user", match: (p) => p.startsWith("/admin/account") },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="space-y-1">
      {items.map((item) => {
        const active = item.match(pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${
              active ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon name={item.icon} className="size-[18px]" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Desktop: fixed sidebar. Mobile: top bar with a slide-down menu. `footer` is the user card + sign-out. */
export function AdminShell({ brand, footer, children }: { brand: ReactNode; footer: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[256px_1fr]">
      <aside className="hidden flex-col bg-[#0b1527] px-4 py-5 lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="px-2 pb-6">{brand}</div>
        <NavLinks />
        <div className="mt-auto border-t border-white/10 pt-4">{footer}</div>
      </aside>

      <div className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1527] lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          {brand}
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-lg text-white hover:bg-white/10"
          >
            <Icon name={open ? "close" : "menu"} className="size-5" />
          </button>
        </div>
        {open ? (
          <div className="space-y-4 border-t border-white/10 px-4 py-4">
            <NavLinks onNavigate={() => setOpen(false)} />
            <div className="border-t border-white/10 pt-4">{footer}</div>
          </div>
        ) : null}
      </div>

      <div className="min-w-0">{children}</div>
    </div>
  );
}
