export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "https://techneestacademy.com/api"
).replace(/\/+$/, "");

export const TARGET_COURSE_ID =
  import.meta.env.VITE_COURSE_ID || "6b1fc5b00558c5cc36b843f4";

export const TARGET_COURSE_URL =
  import.meta.env.VITE_COURSE_URL ||
  `https://techneestacademy.com/course-info/${TARGET_COURSE_ID}`;

export function isSafeCheckoutRedirect(redirectUrl) {
  if (!redirectUrl || typeof redirectUrl !== "string") return false;
  try {
    const parsed = new URL(redirectUrl);
    const expected = new URL(TARGET_COURSE_URL);
    const allowedHosts = new Set([
      expected.host,
      "techneestacademy.com",
      "www.techneestacademy.com",
    ]);
    if (
      import.meta.env.DEV &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    ) {
      allowedHosts.add(parsed.host);
    }
    return (
      (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      allowedHosts.has(parsed.host) &&
      parsed.pathname.startsWith(`/course-info/${TARGET_COURSE_ID}`) &&
      parsed.searchParams.has("checkoutCode")
    );
  } catch {
    return false;
  }
}
