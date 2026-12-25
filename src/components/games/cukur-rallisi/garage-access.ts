import type { Vehicle } from "./vehicles";

// A local play mode, never a waiver of the server's ranked garage checks.
// Match the leaderboard's case-insensitive identity after trimming the input.
export const FREE_DRIVE_NAME = "juju26";

export function isFreeDriveName(name: string) {
  return name.trim().toLowerCase() === FREE_DRIVE_NAME;
}

export function garageAccess(points: number, nickname: string) {
  const freeDrive = isFreeDriveName(nickname);
  return {
    points,
    freeDrive,
    isLocked: (car: Vehicle) => !freeDrive && car.cost > points,
  };
}
export type GarageAccess = ReturnType<typeof garageAccess>;
