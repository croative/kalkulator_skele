import { NextResponse } from "next/server"

export async function GET() {
  // Using server-only env var (without NEXT_PUBLIC_ prefix)
  const apiKey = process.env.GOOGLE_MAPS_API_KEY

  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 })
  }

  // This endpoint serves the API key to the client for Google Maps
  // This is secure because the key should be restricted by domain in Google Cloud Console
  return NextResponse.json({ apiKey })
}
