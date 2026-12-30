import { NextResponse } from "next/server";

/** Example Route Handler. Delete `app/api/health` if your product does not need it. */
export function GET() {
  return NextResponse.json({ status: "ok", timestamp: new Date().toISOString() });
}
