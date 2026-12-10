import { redirect } from "next/navigation";

import { getSession, type AdminUser } from "./session";

/**
 * The one gate for everything under /admin. Call it at the top of every admin
 * page, server action and API route; the layout alone is NOT enough, because
 * server actions can be called directly. Redirects to the login page when
 * there is no valid session.
 */
export async function requireAdmin(): Promise<AdminUser & { tokenHash: string }> {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}
