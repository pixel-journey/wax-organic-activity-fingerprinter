import { describe, expect, it } from "vitest";
import {
  buildFlags,
  classifyIndex,
  compareFingerprints,
  computeIntervalStats,
  computeIntervals,
  demoMechanicalTimestamps,
  demoOrganicTimestamps,
  fingerprintTimestamps,
  humanityCertaintyFromStats,
} from "./engines";

describe("computeIntervals", () => {
  it("sorts timestamps before measuring gaps and keeps zero gaps", () => {
    expect(computeIntervals([5, 1, 3, 3])).toEqual([2, 0, 2]);
  });

  it("returns no intervals for fewer than two timestamps", () => {
    expect(computeIntervals([])).toEqual([]);
    expect(computeIntervals([42])).toEqual([]);
  });

  it("does not mutate the caller's array", () => {
    const input = [3, 1, 2];
    computeIntervals(input);
    expect(input).toEqual([3, 1, 2]);
  });
});

describe("computeIntervalStats", () => {
  it("computes population mean, standard deviation and CV", () => {
    const s = computeIntervalStats([10, 20, 30]);
    expect(s.count).toBe(3);
    expect(s.meanSeconds).toBe(20);
    expect(s.stdDevSeconds).toBeCloseTo(Math.sqrt(200 / 3), 12);
    expect(s.minSeconds).toBe(10);
    expect(s.maxSeconds).toBe(30);
    expect(s.coefficientOfVariation).toBeCloseTo(Math.sqrt(200 / 3) / 20, 12);
  });

  it("returns zeros for an empty list instead of NaN or Infinity", () => {
    const s = computeIntervalStats([]);
    expect(s).toEqual({
      count: 0,
      meanSeconds: 0,
      stdDevSeconds: 0,
      minSeconds: 0,
      maxSeconds: 0,
      coefficientOfVariation: 0,
    });
  });

  it("keeps CV at 0 when every interval is zero (mean 0)", () => {
    const s = computeIntervalStats([0, 0, 0]);
    expect(s.meanSeconds).toBe(0);
    expect(s.coefficientOfVariation).toBe(0);
    expect(Number.isNaN(s.coefficientOfVariation)).toBe(false);
  });
});

describe("classifyIndex", () => {
  it("uses 70 and 45 as inclusive lower bounds", () => {
    expect(classifyIndex(70)).toBe("likely_organic");
    expect(classifyIndex(69)).toBe("mixed");
    expect(classifyIndex(45)).toBe("mixed");
    expect(classifyIndex(44)).toBe("likely_mechanical");
  });
});

describe("humanityCertaintyFromStats", () => {
  it("stays at the neutral 45 when the sample is too small", () => {
    const stats = computeIntervalStats(computeIntervals(demoOrganicTimestamps(4)));
    expect(humanityCertaintyFromStats(stats, 4)).toBe(45);
    const few = computeIntervalStats([1, 2, 3]);
    expect(few.count).toBe(3);
    expect(humanityCertaintyFromStats(few, 50)).toBe(45);
  });

  it("never leaves the 5 to 98 band", () => {
    const wide = computeIntervalStats([0, 100000, 1, 99999, 5, 50000, 2, 70000, 3]);
    expect(humanityCertaintyFromStats(wide, 100000)).toBeLessThanOrEqual(98);
    const flat = computeIntervalStats(computeIntervals(demoMechanicalTimestamps(200)));
    expect(humanityCertaintyFromStats(flat, 200)).toBeGreaterThanOrEqual(5);
  });
});

describe("flags", () => {
  it("warns about small samples below 10 timestamps", () => {
    const r = fingerprintTimestamps(demoMechanicalTimestamps(9));
    expect(r.flags.map((f) => f.id)).toContain("small-sample");
    const r10 = fingerprintTimestamps(demoMechanicalTimestamps(10));
    expect(r10.flags.map((f) => f.id)).not.toContain("small-sample");
  });

  it("flags an empty series as a small sample with index 45", () => {
    const r = fingerprintTimestamps([]);
    expect(r.sampleSize).toBe(0);
    expect(r.humanityCertaintyIndex).toBe(45);
    expect(r.flags.map((f) => f.id)).toEqual(["small-sample"]);
  });

  it("returns the neutral flag when nothing else applies", () => {
    const stats = computeIntervalStats([100, 150, 90, 130, 110, 140, 95, 125, 105]);
    const flags = buildFlags(stats, 10, 55);
    expect(flags.map((f) => f.id)).toEqual(["neutral"]);
  });
});

describe("compareFingerprints", () => {
  it("is symmetric in the sign of the delta", () => {
    const ab = compareFingerprints(demoOrganicTimestamps(28), demoMechanicalTimestamps(28));
    const ba = compareFingerprints(demoMechanicalTimestamps(28), demoOrganicTimestamps(28));
    expect(ab.indexDelta).toBe(-ba.indexDelta);
    expect(ba.aHigher).toBe(false);
  });

  it("reports no difference for identical series", () => {
    const same = compareFingerprints(demoOrganicTimestamps(28), demoOrganicTimestamps(28));
    expect(same.indexDelta).toBe(0);
    expect(same.aHigher).toBe(false);
  });
});
