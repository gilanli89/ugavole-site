import { NextResponse } from "next/server";
import { fetchExchangeRates } from "@/lib/api/exchange";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    const pairs = await fetchExchangeRates();
    const fetched_at = new Date().toISOString();
    return NextResponse.json(
      { pairs, fetched_at, source: "sundoviz.com" },
      { headers }
    );
  } catch {
    return NextResponse.json({ error: "Döviz kurları alınamadı" }, { status: 502, headers });
  }
}
