import { NextRequest, NextResponse } from "next/server";
import { fetchWeather } from "@/lib/api/weather";

export async function GET(request: NextRequest) {
  const city = request.nextUrl.searchParams.get("city") ?? "lefkosa";
  const headers = { "Cache-Control": "no-store" };

  try {
    const data = await fetchWeather(city);
    return NextResponse.json(data, {
      headers,
    });
  } catch {
    return NextResponse.json({ error: "Hava durumu alınamadı" }, { status: 502, headers });
  }
}
