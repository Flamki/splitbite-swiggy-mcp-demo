import { NextRequest, NextResponse } from "next/server";

const SWIGGY_AUTH_BASE = "https://mcp.swiggy.com";

export async function GET(request: NextRequest) {
  const clientId = process.env.SWIGGY_MCP_CLIENT_ID;
  const clientSecret = process.env.SWIGGY_MCP_CLIENT_SECRET;
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const storedState = request.cookies.get("swiggy_oauth_state")?.value;
  const codeVerifier = request.cookies.get("swiggy_pkce_verifier")?.value;

  if (!clientId || !code || !state || !storedState || !codeVerifier) {
    return redirectWithError(request, "missing_oauth_context");
  }

  if (state !== storedState) {
    return redirectWithError(request, "invalid_oauth_state");
  }

  const origin = request.nextUrl.origin;
  const redirectUri =
    process.env.SWIGGY_MCP_REDIRECT_URI ??
    `${origin}/api/auth/swiggy/callback`;

  const form = new URLSearchParams({
    grant_type: "authorization_code",
    client_id: clientId,
    code,
    redirect_uri: redirectUri,
    code_verifier: codeVerifier,
  });

  if (clientSecret) {
    form.set("client_secret", clientSecret);
  }

  const tokenResponse = await fetch(new URL("/auth/token", SWIGGY_AUTH_BASE), {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form,
  });

  if (!tokenResponse.ok) {
    return redirectWithError(request, "token_exchange_failed");
  }

  const tokenPayload = (await tokenResponse.json()) as {
    access_token?: string;
    expires_in?: number;
  };

  if (!tokenPayload.access_token) {
    return redirectWithError(request, "missing_access_token");
  }

  const response = NextResponse.redirect(new URL("/?swiggy=connected", request.url));
  response.cookies.set("swiggy_access_token", tokenPayload.access_token, {
    httpOnly: true,
    maxAge: tokenPayload.expires_in ?? 5 * 24 * 60 * 60,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  response.cookies.delete("swiggy_pkce_verifier");
  response.cookies.delete("swiggy_oauth_state");
  return response;
}

function redirectWithError(request: NextRequest, error: string) {
  const url = new URL("/", request.url);
  url.searchParams.set("swiggy_error", error);
  return NextResponse.redirect(url);
}
