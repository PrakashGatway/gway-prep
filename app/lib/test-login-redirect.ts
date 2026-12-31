export function isTestDashboardDestination(value: string) {
  try {
    const url = new URL(value);
    const dashboard = process.env.NEXT_PUBLIC_DASHBOARD_URL ||
      (process.env.NODE_ENV === "development" ? "http://localhost:5173" : "https://dashboard.ooshasprep.com");
    return url.origin === new URL(dashboard).origin &&
      /^\/(?:mcq|gmat|gre|pte)\/tests\/[a-f\d]{24}\/?$/i.test(url.pathname) && !url.search && !url.hash;
  } catch {
    return false;
  }
}
