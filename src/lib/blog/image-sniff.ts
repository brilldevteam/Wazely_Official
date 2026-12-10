export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export type AllowedImageType = "image/jpeg" | "image/png" | "image/webp" | "image/gif";

/**
 * Decides the image type from the file's own first bytes. The filename and the
 * browser-reported type are ignored because the uploader controls them. SVG is
 * deliberately not allowed (it can carry scripts).
 */
export function sniffImageType(bytes: Uint8Array): AllowedImageType | null {
  const startsWith = (...signature: number[]) =>
    signature.every((value, index) => bytes[index] === value);

  if (startsWith(0xff, 0xd8, 0xff)) return "image/jpeg";
  if (startsWith(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return "image/png";
  if (startsWith(0x47, 0x49, 0x46, 0x38) && (bytes[4] === 0x37 || bytes[4] === 0x39) && bytes[5] === 0x61) {
    return "image/gif";
  }
  // RIFF....WEBP
  if (
    startsWith(0x52, 0x49, 0x46, 0x46) &&
    bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
  ) {
    return "image/webp";
  }
  return null;
}
