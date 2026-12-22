export function isTrustedBrowserRequest(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site) {
    return site === "same-origin" || site === "none";
  }
  const origin = request.headers.get("origin");
  return Boolean(origin) && origin !== "null";
}

export function publicOrigin(request: Request): string {
  const origin = request.headers.get("origin");
  if (origin && origin !== "null") {
    try {
      const url = new URL(origin);
      if (url.protocol === "https:" || url.protocol === "http:") {
        return url.origin;
      }
    } catch {
      // Fall through to the request URL origin for same-host navigations.
    }
  }
  return new URL(request.url).origin;
}

export function clip(value: unknown, max: number): string {
  return String(value ?? "")
    .trim()
    .slice(0, max);
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 160;
}
