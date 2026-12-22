import { NextRequest, NextResponse } from "next/server";

const unavailable =
  "The inquiry form is temporarily unavailable. Please email cyrusmanatad227@gmail.com or try again later.";
const tokenField = "cf-turnstile-response";

/**
 * Checks a Turnstile token with Cloudflare. Returns null when it passes, or the
 * response to send. Without TURNSTILE_SECRET_KEY the check is off (local work).
 */
async function verifyTurnstile(
  token: unknown,
  siteUrl: string | undefined,
): Promise<NextResponse | null> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return null;
  const rejected = NextResponse.json(
    {
      message:
        "The security check did not pass. Please try again, or email me directly.",
    },
    { status: 400 },
  );
  if (typeof token !== "string" || !token || token.length > 2048)
    return rejected;
  let result: { success?: boolean; hostname?: string; action?: string };
  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({ secret, response: token }),
        signal: AbortSignal.timeout(10000),
        cache: "no-store",
      },
    );
    if (!response.ok) throw new Error("Turnstile unavailable");
    result = await response.json();
  } catch {
    // Fail closed: without a verdict the inquiry is not forwarded.
    return NextResponse.json({ message: unavailable }, { status: 503 });
  }
  if (result.success !== true) return rejected;
  if (siteUrl && result.hostname !== new URL(siteUrl).hostname) return rejected;
  if (result.action && result.action !== "inquiry") return rejected;
  return null;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const expectedOrigin = process.env.SITE_URL
    ? new URL(process.env.SITE_URL).origin
    : `${request.nextUrl.protocol}//${request.headers.get("host")}`;
  if (origin && origin !== expectedOrigin)
    return NextResponse.json(
      { message: "Please submit your inquiry from this website." },
      { status: 403 },
    );
  try {
    const text = await request.text();
    if (text.length > 16000)
      return NextResponse.json(
        { message: "Your inquiry is too long." },
        { status: 413 },
      );
    let body: unknown;
    try {
      body = JSON.parse(text);
    } catch {
      return NextResponse.json(
        { message: "Please check your inquiry and try again." },
        { status: 400 },
      );
    }
    if (body === null || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { message: "Please check your inquiry and try again." },
        { status: 400 },
      );
    }
    const { [tokenField]: token, ...inquiry } = body as Record<string, unknown>;
    const failed = await verifyTurnstile(token, process.env.SITE_URL);
    if (failed) return failed;
    const url = `${(process.env.LARAVEL_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "")}/api/v1/inquiries`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(inquiry),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (response.status >= 500) throw new Error("Backend unavailable");
    const result = await response.json();
    return NextResponse.json(result, { status: response.status });
  } catch {
    return NextResponse.json({ message: unavailable }, { status: 503 });
  }
}
