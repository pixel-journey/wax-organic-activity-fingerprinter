# Interval variance into a soft Humanity Certainty Index

> **Trust:** `educational-reference`  
> **Catalog:** `wax-ecosystem-blueprint-catalog` (private index; not this public course)

**One-sentence goal:** Teach pure interval statistics that map coefficient of variation into a 0–100 Humanity Certainty Index, with organic-jitter versus fixed-60 s demos — without claiming identity verification.

Four timestamps stay at index `45`. Five equal `60`-second gaps score `22`. Eight score `24`. Nine hit the floor of `5`. [FOUR-STAMPS.md](FOUR-STAMPS.md).

**Real code:** `npm test`. **Does not** ban, airdrop, or treat the index as proof.

The course is [EDUCATION.md](EDUCATION.md) (beginner, intermediate, masterclass).

## What is true (executed)

| Rule | Result |
| --- | --- |
| organic demo (28) | HCI `53`, classification `mixed`, flag `neutral` |
| mechanical demo (28) | HCI `5`, classification `likely_mechanical`, flags `near-zero-variance` and `mechanical-lean` |
| three timestamps | HCI `45` |
| `compareFingerprints(organic, mechanical)` | indexDelta `48`, aHigher true |
| `likely_organic` | starts at `70`. The jittered demo does not reach it. |

## What is in the repo

| Piece | Role |
| --- | --- |
| `examples/engines.ts` | intervals, stats, HCI, flags, demos, **compare** |
| `examples/engines.test.ts` | locked indexes + compare |
| `examples/live/hyperion.ts` | optional soft-fail timestamp fetch (not in unit tests) |
| `app/page.tsx` | interactive demo |
| Docs | EDUCATION · POLICY · ARCHITECTURE · VERIFICATION-LOG |

## Run

```bash
npm install
npm test
npm run dev
```

## Related

- `wax-behavioral-anomaly-detector` (inverse framing: low variance → high anomaly)
- `wax-temporal-behavior-heatmap`

MIT — Pixel Journey
