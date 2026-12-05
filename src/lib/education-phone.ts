/** Converts local mobile input to the E.164 format used by enquiries. */
export function normalizeEducationPhone(input: string): string | null {
  const value = input.trim().replace(/[ -]/g, "");
  const mobile = /^(?:\+91)?([6-9]\d{9})$/.exec(value);
  return mobile ? `+91${mobile[1]}` : null;
}
