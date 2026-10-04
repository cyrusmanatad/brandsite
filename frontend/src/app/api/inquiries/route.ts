import { NextRequest, NextResponse } from "next/server";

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
    const url = `${(process.env.LARAVEL_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "")}/api/v1/inquiries`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (response.status >= 500) throw new Error("Backend unavailable");
    const result = await response.json();
    return NextResponse.json(result, { status: response.status });
  } catch {
    return NextResponse.json(
      {
        message:
          "The inquiry form is temporarily unavailable. Please email cyrusmanatad227@gmail.com or try again later.",
      },
      { status: 503 },
    );
  }
}
