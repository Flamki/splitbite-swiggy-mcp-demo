import type { Metadata } from "next";
import type { Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SplitBite | Swiggy MCP Demo",
  description:
    "Collaborative group ordering room with AI-assisted optimization and bill splitting.",
  applicationName: "SplitBite",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SplitBite",
  },
  formatDetection: {
    telephone: false,
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#fc5f17",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
