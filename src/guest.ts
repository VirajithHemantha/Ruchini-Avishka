export const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"] as const;

/** Builds the guest display name. "Dear" adds nothing (the greeting already says Dear). */
export function buildDisplayName(prefix: string | null, name: string | null): string {
  const n = (name || "").trim().replace(/\s+/g, " ");
  if (!n) return "";
  const p = (prefix || "").trim();
  if (p === "Family") return `${n} and Family`;
  if (!p || p === "Dear") return n;
  return `${p} ${n}`;
}

/** Reads guest info from /{name}?prefix=... (and the older ?prefix=&name= form). */
export function readGuestFromUrl(): string {
  const params = new URLSearchParams(window.location.search);
  let name = params.get("name");
  if (!name) {
    const seg = window.location.pathname.replace(/^\/+|\/+$/g, "");
    if (seg && !seg.includes("/") && seg !== "admin" && seg !== "index.html") {
      try { name = decodeURIComponent(seg); } catch { name = seg; }
    }
  }
  return buildDisplayName(params.get("prefix"), name);
}
