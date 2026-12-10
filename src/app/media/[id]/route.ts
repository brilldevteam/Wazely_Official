import { uuidPattern } from "@/lib/blog/config";
import { getMedia } from "@/lib/blog/admin-posts";
import { isDatabaseConfigured } from "@/lib/db/pool";

/**
 * Public images for blog posts. The id is a random UUID (validated before the
 * query), the type comes from the database (set by magic-byte sniffing at
 * upload), and nosniff + a locked-down CSP stop the file ever being run as
 * anything but an image.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!uuidPattern.test(id) || !isDatabaseConfigured) {
    return new Response("Not found", { status: 404 });
  }

  const media = await getMedia(id);
  if (!media) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(media.data), {
    headers: {
      "Content-Type": media.mime,
      "Content-Length": String(media.data.length),
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      // The id changes whenever the image does, so it can be cached for good.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
