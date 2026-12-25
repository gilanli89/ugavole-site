"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, Pill } from "lucide-react";
import type { PharmacyResponse } from "@/lib/api/pharmacy";
import { cyprusDay, formatCyprusDay, pharmacyPhones, PHARMACY_REFRESH_SECONDS, PHARMACY_SOURCE_URL } from "@/lib/guncel";
import { useCurrentFeed } from "./useCurrentFeed";

export default function PharmacyWidget() {
  const { data, loading } = useCurrentFeed<PharmacyResponse>("/api/eczane", PHARMACY_REFRESH_SECONDS, true);
  const day = cyprusDay();
  const pharmacies = data?.date === day ? data.pharmacies : [];
  const today = data ? formatCyprusDay(day, { day: "numeric", month: "long" }) : null;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-green-700 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Pill className="w-4 h-4" />
          <h2 className="font-bold text-sm uppercase tracking-wider">Nöbetçi Eczaneler</h2>
        </div>
        <div className="flex items-center gap-2">
          {today && <span className="text-xs opacity-70">{today}</span>}
          <Link href="/guncel/eczaneler" className="text-xs opacity-70 hover:opacity-100 underline">
            Tümü →
          </Link>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="px-4 py-3 animate-pulse space-y-2">
              <div className="h-4 bg-gray-200 rounded w-40" />
              <div className="h-3 bg-gray-100 rounded w-56" />
            </div>
          ))
        ) : pharmacies.length === 0 ? (
          <p className="px-4 py-3 text-sm text-gray-500">
            Bugünün listesi şu an alınamıyor.{" "}
            <a href={PHARMACY_SOURCE_URL} className="underline underline-offset-2">KTEB nöbet listesi</a>
          </p>
        ) : (
          pharmacies.slice(0, 4).map((ph) => (
            <div key={ph.id} className="px-4 py-3 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-900 truncate">{ph.name}</p>
                  <div className="flex items-center gap-1 mt-0.5 text-xs text-gray-500">
                    <MapPin className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{ph.address}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{ph.open_hours}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  {pharmacyPhones(ph).map((phone, index) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      aria-label={`${ph.name} ${phone} numarasını ara`}
                      className="flex items-center gap-1 bg-green-50 text-green-700 hover:bg-green-100 px-2.5 py-1.5 rounded-lg text-xs font-medium"
                    >
                      <Phone className="w-3 h-3" />
                      {index ? "Diğer hat" : "Ara"}
                    </a>
                  ))}
                </div>
              </div>
              {ph.district && <span className="inline-block mt-1.5 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                {ph.district}
              </span>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
