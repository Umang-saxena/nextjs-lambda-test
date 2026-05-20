const isProd = process.env.APP_ENV === "prod";

export function apiLog(
  route: string,
  message: string,
  meta?: Record<string, unknown>
): void {
  if (isProd) return;
  const payload = meta ? ` ${JSON.stringify(meta)}` : "";
  console.log(`[API ${route}] ${message}${payload}`);
}
