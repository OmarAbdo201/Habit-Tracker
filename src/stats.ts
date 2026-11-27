import type { Completions, DailyPoint } from "./types";

export function getDailyCounts(
  days: string[],
  completions: Completions
): DailyPoint[] {
  const result: DailyPoint[] = [];

  for (let i = 0; i < days.length; i++) {
    const list = completions[days[i]] || [];

    result.push({
      day: days[i].slice(8),
      count: list.length,
    });
  }

  return result;
}