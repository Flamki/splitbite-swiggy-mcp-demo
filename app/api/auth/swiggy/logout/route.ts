import { NextResponse } from "next/server";

export function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete("swiggy_access_token");
  return response;
}
