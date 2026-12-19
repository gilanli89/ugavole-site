import { NextRequest, NextResponse } from "next/server";
import { cities, islandDay, solarTimes } from "@/app/gun-batimi/solar";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("sehir") ?? "lefkosa";
  const city = cities.find((item) => item.id === id);
  const headers = { "Cache-Control": "no-store" };
  if (!city) return NextResponse.json({ error: "Geçersiz şehir" }, { status: 400, headers });
  return NextResponse.json(solarTimes(city, islandDay(Date.now())), { headers });
}
