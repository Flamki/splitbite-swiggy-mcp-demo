import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    app: "SplitBite",
    mode: "local-prototype",
    mcp: "mocked-until-swiggy-access",
  });
}
