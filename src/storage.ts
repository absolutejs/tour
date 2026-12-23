/** The browser's storage, or null when there is none (server rendering) or
 *  it is blocked: with site data blocked, or in some sandboxed iframes, even
 *  reading `localStorage` throws a SecurityError. The tour then still runs,
 *  unpersisted. */
export const browserStorage = (kind: "local" | "session"): Storage | null => {
  try {
    if (kind === "local")
      return typeof localStorage === "undefined" ? null : localStorage;

    return typeof sessionStorage === "undefined" ? null : sessionStorage;
  } catch {
    return null;
  }
};

/** Runs a storage write, warning instead of throwing when the browser
 *  refuses it (quota, privacy mode). */
export const persistQuietly = (what: string, write: () => void) => {
  try {
    write();
  } catch (err) {
    console.warn(`[tour] ${what} persist failed`, err);
  }
};
