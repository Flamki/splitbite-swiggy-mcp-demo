import { NextResponse } from "next/server";
import { menuItems } from "@/lib/swiggy-mcp";

export function GET() {
  return NextResponse.json({
    source: "mock-swiggy-mcp",
    server: "Food",
    tool: "menus.get",
    attribution: "Powered by Swiggy MCP",
    data: menuItems,
  });
}
