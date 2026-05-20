import { NextRequest, NextResponse } from "next/server";
import { signToken } from "@/lib/auth";
import { apiLog } from "@/lib/logger";

const DEMO_USERNAME = process.env.DEMO_USERNAME ?? "demo";
const DEMO_PASSWORD = process.env.DEMO_PASSWORD ?? "demo123";

export async function POST(request: NextRequest) {
  apiLog("/api/auth/login", "POST request received");

  let body: { username?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    apiLog("/api/auth/login", "invalid JSON body");
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { username, password } = body;

  if (!username || !password) {
    apiLog("/api/auth/login", "missing credentials");
    return NextResponse.json(
      { error: "username and password are required" },
      { status: 400 }
    );
  }

  if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    apiLog("/api/auth/login", "authentication failed", { username });
    return NextResponse.json(
      { error: "Invalid username or password" },
      { status: 401 }
    );
  }

  const token = await signToken({
    sub: username,
    username,
  });

  apiLog("/api/auth/login", "authentication succeeded", { username });

  return NextResponse.json({
    token,
    tokenType: "Bearer",
    expiresIn: "1h",
  });
}
