import { NextRequest, NextResponse } from "next/server";
import { getBearerToken, verifyToken } from "@/lib/auth";
import { apiLog } from "@/lib/logger";

export async function GET(request: NextRequest) {
  apiLog("/api/auth/me", "GET request received");

  const token = getBearerToken(request.headers.get("authorization"));

  if (!token) {
    apiLog("/api/auth/me", "missing bearer token");
    return NextResponse.json(
      { error: "Authorization header with Bearer token is required" },
      { status: 401 }
    );
  }

  const payload = await verifyToken(token);

  if (!payload) {
    apiLog("/api/auth/me", "invalid or expired token");
    return NextResponse.json(
      { error: "Invalid or expired token" },
      { status: 401 }
    );
  }

  apiLog("/api/auth/me", "token verified", { username: payload.username });

  return NextResponse.json({
    user: {
      id: payload.sub,
      username: payload.username,
    },
  });
}
