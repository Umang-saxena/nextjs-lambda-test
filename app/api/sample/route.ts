import { NextResponse } from "next/server";
import { apiLog } from "@/lib/logger";

export async function GET() {
  apiLog("/api/sample", "GET request received");

  const body = {
    message: "Hello from sample API",
    items: [
      { id: 1, name: "alpha" },
      { id: 2, name: "beta" },
    ],
  };

  apiLog("/api/sample", "responding", body);

  return NextResponse.json(body);
}
