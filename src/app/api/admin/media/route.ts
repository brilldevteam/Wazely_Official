import { insertMedia } from "@/lib/blog/admin-posts";
import { MAX_UPLOAD_BYTES, sniffImageType } from "@/lib/blog/image-sniff";
import { getSession } from "@/lib/auth/session";

/**
 * Image upload for the blog editor. Only a signed-in admin may call it, the
 * request must come from this site (Origin check on top of the SameSite
 * cookie), the size is capped before the body is read, and the file type is
 * decided from its bytes.
 */
const MAX_REQUEST_BYTES = MAX_UPLOAD_BYTES + 64 * 1024;

function json(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return json(401, { error: "Please sign in again." });

  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  let originHost: string | null = null;
  try {
    originHost = origin ? new URL(origin).host : null;
  } catch {
    originHost = null;
  }
  if (!originHost || !host || originHost !== host) {
    return json(403, { error: "Request refused." });
  }

  const length = Number(request.headers.get("content-length") ?? "");
  if (!Number.isFinite(length) || length <= 0) return json(411, { error: "Length required." });
  if (length > MAX_REQUEST_BYTES) return json(413, { error: "Image too large (max 5 MB)." });

  let file: FormDataEntryValue | null;
  try {
    file = (await request.formData()).get("file");
  } catch {
    return json(400, { error: "Invalid upload." });
  }
  if (!(file instanceof File) || file.size === 0) return json(400, { error: "Choose an image." });
  if (file.size > MAX_UPLOAD_BYTES) return json(413, { error: "Image too large (max 5 MB)." });

  const bytes = Buffer.from(await file.arrayBuffer());
  const type = sniffImageType(bytes);
  if (!type) {
    return json(415, { error: "Only JPG, PNG, WebP or GIF images are allowed." });
  }

  const id = await insertMedia(type, bytes, session.id);
  return json(201, { id, url: `/media/${id}` });
}
