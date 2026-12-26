import type { TrafficFine } from "./traffic-fines";

export const DOCUMENTS = [
  { id: "ehliyet", name: "Ehliyet", price: 120, validity: 14 },
  { id: "ruhsat", name: "Ruhsat", price: 160, validity: 12 },
  { id: "sigorta", name: "Sigorta", price: 200, validity: 13 },
] as const;
export type DocumentId = (typeof DOCUMENTS)[number]["id"];
type Check = {
  quote: string;
  required: readonly DocumentId[];
  duration: number;
  task?: "breath";
};
export const CHECKPOINT_VARIANTS: readonly Check[] = [
  {
    quote: "Ehliyet ve ruhsatınızı görebilir miyim?",
    required: ["ehliyet", "ruhsat"],
    duration: 1.65,
  },
  {
    quote: "Ehliyetinizi ve sigorta belgenizi rica edeyim.",
    required: ["ehliyet", "sigorta"],
    duration: 1.5,
  },
  {
    quote: "Ruhsatınızı uzatın, aracın kaydına bakalım.",
    required: ["ruhsat"],
    duration: 1.45,
  },
  {
    quote: "Lefkoşa’ya mı? Önce ehliyetinizi alayım.",
    required: ["ehliyet"],
    duration: 1.5,
  },
  {
    quote: "Ehliyetiniz lütfen. Bir de alkol kontrolü yapacağız.",
    required: ["ehliyet"],
    duration: 1.25,
    task: "breath",
  },
  {
    quote: "Ruhsat ve sigortayı da kontrol edelim.",
    required: ["ruhsat", "sigorta"],
    duration: 1.6,
  },
];

// Fictional route and speed limits. Camera positions do not represent real sites.
export const ZONES = [
  [0, 70],
  [2.15, 100],
  [5.2, 80],
  [9.3, 70],
  [12.75, 90],
  [16.1, 110],
  [20.9, 80],
  [24.1, 100],
  [27, 60],
] as const;
export const limitAt = (km: number) => {
  for (let i = ZONES.length - 1; i >= 0; i--)
    if (km >= ZONES[i][0]) return ZONES[i][1];
  return ZONES[0][1];
};
export const nextZone = (km: number) => ZONES.find(([at]) => at > km);
export const RADAR_FINE = 180;
export const BELT_FINE = 120;
export type Patrol = {
  at: number;
  variant: number;
  reveal: number;
  kind: "tripod" | "concealed" | "handheld";
};
export type RunPlan = { patrols: Patrol[]; wrongways: number[] };
export type Incident = {
  post: Patrol;
  speed: number;
  limit: number;
  belted: boolean;
  seconds: number;
  points: number;
  fine: TrafficFine;
  settlement?: "paid" | "served";
  braked: boolean;
  stopAt: number;
  startSpeed: number;
  startLane: number;
};
export function makePlan(random: () => number): RunPlan {
  const variants = CHECKPOINT_VARIANTS.map((_, i) => i);
  for (let i = variants.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [variants[i], variants[j]] = [variants[j], variants[i]];
  }
  const wrongways = [10.8 + random() * 2.4, 23 + random() * 2.1];
  const patrols: Patrol[] = [];
  // Pick from the entire drive. Leave space for braking after a limit change,
  // a pull-over, and the full duration of a wrong-way encounter. Bounded
  // sampling keeps pathological random functions safe in the verifier.
  const count = 4 + Math.floor(random() * 3);
  const candidates: number[] = [];
  for (let i = 0; i < 268; i++) {
    const at = 1.5 + i * 0.1;
    if (wrongways.some((w) => at > w - 2.85 && at < w + 0.65)) continue;
    if (ZONES.some(([z]) => at >= z - 0.12 && at < z + 0.46)) continue;
    candidates.push(at);
  }
  while (patrols.length < count && candidates.length) {
    const at =
      candidates[Math.floor(random() * candidates.length)] + random() * 0.07;
    const kind = (["tripod", "concealed", "handheld"] as const)[
      Math.floor(random() * 3)
    ];
    patrols.push({
      at,
      kind,
      variant: variants[patrols.length],
      reveal:
        (kind === "concealed" ? 0.17 : kind === "handheld" ? 0.33 : 0.48) +
        random() * 0.26,
    });
    for (let i = candidates.length - 1; i >= 0; i--) {
      if (Math.abs(at - candidates[i]) < 2.38) candidates.splice(i, 1);
    }
  }
  return { patrols: patrols.sort((a, b) => a.at - b.at), wrongways };
}

/** Same world scale as stationary hazards; ground contact is z=.08. */
export const worldDepth = (at: number, distance: number) =>
  ((at - distance) * 300) / 340 + 0.08;
