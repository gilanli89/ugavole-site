import { NextResponse } from "next/server";
import { getPharmacySnapshot } from "@/lib/api/pharmacy";
import type { Pharmacy } from "@/lib/api/pharmacy";
import { cyprusDay } from "@/lib/guncel";

export type { Pharmacy };

export async function GET() {
  const today = cyprusDay();
  const headers = { "Cache-Control": "no-store" };

  try {
    return NextResponse.json(await getPharmacySnapshot(today), { headers });
  } catch (err) {
    console.error("Eczane scraping hatası:", err);
    return NextResponse.json(
      { pharmacies: [], date: today, error: "Nöbetçi eczane bilgisi alınamadı." },
      { status: 502, headers }
    );
  }
}
