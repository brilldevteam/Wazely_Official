import type { Metadata } from "next";
import type { ReactNode } from "react";

import "../globals.css";

import { fontVariables } from "@/app/fonts";

/** Admin has its own <html>: no public header, footer, analytics or indexing. */
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Wazely Admin" },
  icons: { icon: "/wazely-favicon.png", apple: "/wazely-favicon.png" },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={fontVariables}>
      <body className="min-h-screen bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
