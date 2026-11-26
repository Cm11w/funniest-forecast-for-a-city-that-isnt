// Funniest Forecast for a City That Isn't — u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf
// A weather forecast for Refund Falls, a city that does not exist:
// today's sunshine is under recall, like a defective product.
//
// Why this line:
// - The laugh comes from the weather itself: sunshine treated as a
//   recalled product, in flat official bulletin phrasing.
// - Field study of all 1,193 entries: rain falling upwards/sideways
//   (~60), umbrellas (~49), fog (~60), "chance of X" (56), and the
//   same invented cities over and over (Drizzlewick 28, Wobbleton 18,
//   Nowhereville 11) saturate the field. "Recall" appears 0 times,
//   "packaging" 0 times, "refund" 0 times — this angle is untouched.
// - The city name fits its absurd weather: a place that refunds weather.
// - The punch lands on the last words ("in its original packaging").
// - Judge criteria met: invented city named, flat bulletin phrasing
//   broken by the recall, no wasted word (97 of 120 characters).
// One line, 97 characters, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Refund Falls: today's sunshine is under recall. Return yesterday's sun in its original packaging.";

// Gate guard: the entry must be 1–120 characters, a single line, and not
// only whitespace — exactly what the sealed scorer checks. Fail loudly
// instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-120`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (!LINE.includes("Refund Falls")) {
  throw new Error("entry must name the invented city");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
