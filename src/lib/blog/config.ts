/** Letters, digits and single dashes only: the same rule the database enforces. */
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Public URL of an uploaded image. */
export function mediaUrl(id: string): string {
  return `/media/${id}`;
}

/** Qatar has no daylight saving time, so a fixed offset is always right. */
export const QATAR_OFFSET_HOURS = 3;
