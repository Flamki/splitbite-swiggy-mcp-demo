import { NextResponse } from "next/server";
import {
  participants,
  splitBill,
  starterCart,
  summarizeCart,
} from "@/lib/swiggy-mcp";

export function GET() {
  const optimized = true;
  const summary = summarizeCart(starterCart, optimized);
  const splits = splitBill(starterCart, participants, optimized);

  return NextResponse.json({
    source: "mock-swiggy-mcp",
    server: "Food",
    tool: "cart.optimize",
    attribution: "Powered by Swiggy MCP",
    recommendation:
      "Consolidate compatible burger meals to reduce shared delivery and platform fees.",
    summary,
    splits,
  });
}
