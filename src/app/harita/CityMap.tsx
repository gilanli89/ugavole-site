"use client";

import dynamic from "next/dynamic";
import type { GuidePoint } from "@/components/HaritaMap";

const Map = dynamic(() => import("@/components/HaritaMap"), {ssr:false});

export default function CityMap({cities}: {cities: GuidePoint[]}) {
  return <div className="my-6 h-72 overflow-hidden rounded-2xl border border-ugavole-border bg-ugavole-surface-2 sm:h-96"><Map cities={cities} /></div>;
}
