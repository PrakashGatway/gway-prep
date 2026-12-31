import { isTestDashboardDestination } from "./test-login-redirect";

export function getPostLoginRedirect(requested: string | null, origin: string): string {
  const fallback = "https://dashboard.ooshasprep.com/";
  if (!requested) return fallback;
  try {
    const url = new URL(requested, origin);
    if (isTestDashboardDestination(url.href)) return url.href;
    if (url.origin === "https://dashboard.ooshasprep.com") return url.href;
    if (url.origin === origin && /^\/courses\/[^/]+\/?$/.test(url.pathname)) return url.href;
  } catch {
    // Ignore invalid destinations.
  }
  return fallback;
}
