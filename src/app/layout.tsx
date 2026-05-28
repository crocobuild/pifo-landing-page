import type { Metadata } from "next";
import { Carter_One, Inter } from "next/font/google";
import "./globals.css";

const display = Carter_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
  fallback: ["cursive"],
});

const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
  fallback: [
    "ui-sans-serif",
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "sans-serif",
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pifoundation.in"),
  title: "PiFo — India's School for Product Innovators",
  description:
    "PiFo (Product Innovators Foundation) — India's School for Product Innovators. Master AI product design, fix your health, build your career. No fluff, just real growth.",
  authors: [{ name: "PiFo — Product Innovators Foundation" }],
  icons: {
    icon: "/logos/pifo-mark-yellow.svg",
  },
  openGraph: {
    title: "PiFo — India's School for Product Innovators",
    description:
      "PiFo (Product Innovators Foundation) — India's School for Product Innovators. Master AI product design, fix your health, build your career.",
    type: "website",
    url: "https://pifoundation.in",
  },
  twitter: {
    card: "summary_large_image",
    title: "PiFo — India's School for Product Innovators",
    description:
      "PiFo (Product Innovators Foundation) — India's School for Product Innovators. Master AI product design, fix your health, build your career.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
