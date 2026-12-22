const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
export const analyticsId =
  measurementId && /^G-[A-Z0-9]+$/.test(measurementId) ? measurementId : null;

const siteToken = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN?.trim();
export const cloudflareToken =
  siteToken && /^[a-f0-9]{32}$/i.test(siteToken) ? siteToken : null;
