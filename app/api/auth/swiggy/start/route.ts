import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

const SWIGGY_AUTH_BASE = "https://mcp.swiggy.com";

export function GET(request: NextRequest) {
  const clientId = process.env.SWIGGY_MCP_CLIENT_ID;
  if (!clientId) {
    return NextResponse.json(
      { error: "Missing SWIGGY_MCP_CLIENT_ID" },
      { status: 500 },
    );
  }

  const origin = request.nextUrl.origin;
  const redirectUri =
    process.env.SWIGGY_MCP_REDIRECT_URI ??
    `${origin}/api/auth/swiggy/callback`;
  const codeVerifier = crypto.randomBytes(32).toString("base64url");
  const codeChallenge = crypto
    .createHash("sha256")
    .update(codeVerifier)
    .digest("base64url");
  const state = crypto.randomBytes(16).toString("base64url");

  const authorizeUrl = new URL("/auth/authorize", SWIGGY_AUTH_BASE);
  authorizeUrl.searchParams.set("response_type", "code");
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("scope", "mcp:tools mcp:resources mcp:prompts");
  authorizeUrl.searchParams.set("state", state);
  authorizeUrl.searchParams.set("code_challenge", codeChallenge);
  authorizeUrl.searchParams.set("code_challenge_method", "S256");

  const response = NextResponse.redirect(authorizeUrl);
  response.cookies.set("swiggy_pkce_verifier", codeVerifier, {
    httpOnly: true,
    maxAge: 10 * 60,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  response.cookies.set("swiggy_oauth_state", state, {
    httpOnly: true,
    maxAge: 10 * 60,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return response;
}
