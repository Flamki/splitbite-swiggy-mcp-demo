import { NextRequest, NextResponse } from "next/server";

export function GET(request: NextRequest) {
  const hasCookieToken = Boolean(request.cookies.get("swiggy_access_token")?.value);
  const hasEnvToken = Boolean(process.env.SWIGGY_MCP_ACCESS_TOKEN);
  const hasClientId = Boolean(process.env.SWIGGY_MCP_CLIENT_ID);

  return NextResponse.json({
    connected: hasCookieToken || hasEnvToken,
    authConfigured: hasClientId,
    mode: hasCookieToken ? "oauth-cookie" : hasEnvToken ? "env-token" : "stub",
  });
}
