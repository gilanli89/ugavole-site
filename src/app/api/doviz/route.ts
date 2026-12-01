import { NextResponse } from "next/server";
import { fetchExchangeBulletin } from "@/lib/api/exchange";
import { EXCHANGE_SOURCE_URL } from "@/lib/exchange";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    const bulletin = await fetchExchangeBulletin();
    return NextResponse.json(
      {
        ...bulletin,
        fetched_at: new Date().toISOString(),
        source: "mb.gov.ct.tr",
        source_url: EXCHANGE_SOURCE_URL,
      },
      { headers }
    );
  } catch {
    return NextResponse.json({ error: "Döviz kurları alınamadı" }, { status: 502, headers });
  }
}
