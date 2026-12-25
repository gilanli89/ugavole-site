// KKTC Resmî Gazete 68, 2 April 2025, 16/2025, annex to article 5.
// The game uses roadside checks, not the fixed-camera offence codes.
// See docs/cukur-rallisi-v5.md for the schedule and wage notice.
export const tariff = {
  effective: "1 Temmuz 2026",
  grossMonthlyTL: 70_893,
} as const;

function offence(code: string, percent: number, penaltyPoints: number) {
  // 1% of one TL is exactly one kuruş. Sum integer kuruş before formatting.
  return {
    code,
    kurus: tariff.grossMonthlyTL * percent,
    penaltyPoints,
  } as const;
}

const upTo20 = offence("001", 10, 10);
const upTo40 = offence("002", 15, 30);
const over40 = offence("161", 25, 50);
const noBelt = offence("072", 20, 10);

export function trafficFine(speed: number, limit: number, belted: boolean) {
  const excess = Math.max(0, speed - limit);
  const speeding =
    excess > 40 ? over40 : excess > 20 ? upTo40 : excess > 0 ? upTo20 : null;
  const belt = belted ? null : noBelt;
  return {
    excess,
    speeding,
    belt,
    kurus: (speeding?.kurus ?? 0) + (belt?.kurus ?? 0),
    penaltyPoints: (speeding?.penaltyPoints ?? 0) + (belt?.penaltyPoints ?? 0),
  } as const;
}
export type TrafficFine = ReturnType<typeof trafficFine>;

const lira = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
export const formatFine = (kurus: number) => lira.format(kurus / 100) + " TL";
