const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

const rawUrl =
  process.env.NEXT_SITE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  vercelProdUrl ||
  "http://localhost:3000";

export const SITE_URL = rawUrl.replace(/\/+$/, "");
export const SITE_HOSTNAME = new URL(SITE_URL).hostname;
