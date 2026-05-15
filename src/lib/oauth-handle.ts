/** Build a unique-enough handle for OAuth sign-up (sync; DB still enforces uniqueness). */
export function makeOAuthHandle(seed: string): string {
  const cleaned = seed
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "")
    .replace(/^-+/, "")
    .slice(0, 20);
  const base = cleaned && /^[a-z0-9]/.test(cleaned) ? cleaned : `u${cleaned || "ser"}`;
  const suffix = Math.random().toString(36).slice(2, 8);
  const combined = `${base}${suffix}`;
  return combined.slice(0, 32);
}

export function makeHandleFromEmail(email: string): string {
  const local = email.split("@")[0] ?? "user";
  return makeOAuthHandle(local);
}
