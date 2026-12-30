import { describe, expect, it } from "vitest";
import { classifyIndex, computeIntervalStats, computeIntervals, humanityCertaintyFromStats } from "./engines";

function equalGaps(count: number) {
  const stamps = Array.from({ length: count }, (_, i) => i * 60);
  return computeIntervalStats(computeIntervals(stamps));
}

describe("four timestamps stay at 45, and the ninth hits the floor", () => {
  it("does not score a short sample", () => {
    const four = equalGaps(4);
    expect(four.count).toBe(3);
    expect(humanityCertaintyFromStats(four, 100)).toBe(45);
    expect(classifyIndex(45)).toBe("mixed");
    const five = equalGaps(5);
    expect(five.count).toBe(4);
    expect(humanityCertaintyFromStats(five, 5)).toBe(22);
    expect(classifyIndex(22)).toBe("likely_mechanical");
    expect(humanityCertaintyFromStats(equalGaps(8), 8)).toBe(24);
    expect(humanityCertaintyFromStats(equalGaps(9), 9)).toBe(5);
  });
});
