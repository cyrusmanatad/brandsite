import type { Metadata } from "next";
import { Figtree, Young_Serif } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/site";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-figtree",
});
const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-young-serif",
});

const origin = process.env.SITE_URL || "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Cyrus Manatad — Websites & Business Applications",
    template: "%s | Cyrus Manatad",
  },
  description:
    "Business websites and custom applications for local businesses. Work directly with Cyrus Manatad on websites, inventory, sales, and operational tools.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Cyrus Manatad — Websites & Business Applications",
    description:
      "Practical websites and business tools, built around how you work.",
    type: "website",
    locale: "en_PH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${youngSerif.variable}`}
    >
      <body>
        <a
          className="fixed -top-[100px] left-4 z-[99] rounded-control bg-navy px-[18px] py-3 font-semibold text-white focus:top-4"
          href="#main"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
