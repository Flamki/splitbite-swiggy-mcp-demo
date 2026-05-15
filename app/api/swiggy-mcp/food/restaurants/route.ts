import { NextResponse } from "next/server";
import { restaurants } from "@/lib/swiggy-mcp";

export function GET() {
  return NextResponse.json({
    source: "mock-swiggy-mcp",
    server: "Food",
    tool: "restaurants.list",
    attribution: "Powered by Swiggy MCP",
    data: restaurants,
  });
}
