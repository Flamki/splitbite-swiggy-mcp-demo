import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    name: "SplitBite",
    short_name: "SplitBite",
    description: "Collaborative group ordering for Swiggy MCP.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffaf5",
    theme_color: "#fc5f17",
    icons: [
      {
        src: "/icon.svg",
        sizes: "64x64",
        type: "image/svg+xml",
      },
    ],
  });
}
