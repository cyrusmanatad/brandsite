import { ImageResponse } from "next/og";
import { previewTitles } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from(previewTitles.keys(), (name) => ({ name }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const title = previewTitles.get(name);
  if (!title) return new Response(null, { status: 404 });

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#f6f2ea",
        color: "#162642",
        padding: "64px 80px",
        borderLeft: "20px solid #d99b26",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 38 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: 86,
            height: 86,
            background: "#162642",
            color: "white",
            borderRadius: 22,
            marginRight: 24,
            fontSize: 42,
          }}
        >
          cm<span style={{ color: "#d99b26" }}>.</span>
        </div>
        Cyrus Manatad
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 82,
            lineHeight: 1.12,
            letterSpacing: "-3px",
            maxWidth: 970,
          }}
        >
          {title}
        </div>
        <svg width="340" height="22" viewBox="0 0 200 10">
          <path
            d="M2 7 Q 100 1, 198 6"
            stroke="#d99b26"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div style={{ fontSize: 30, color: "#5c5852" }}>cyrusmanatad.com</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
