import { NextResponse } from "next/server";
import { apiLog } from "@/lib/logger";

export async function GET() {
  apiLog("/api/health", "GET request received");

  const body = {
    status: "ok",
    timestamp: new Date().toISOString(),
  };

  apiLog("/api/health", "responding", body);

  return NextResponse.json(body);
}
