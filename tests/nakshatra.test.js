
import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateNakshatra } from "../src/nakshatra.js";

const nakshatras = [
  ["Ashwini", "Ketu"], ["Bharani", "Venus"],
  ["Krittika", "Sun"], ["Rohini", "Moon"],
  ["Mrigashira", "Mars"], ["Ardra", "Rahu"],
  ["Punarvasu", "Jupiter"], ["Pushya", "Saturn"],
  ["Ashlesha", "Mercury"], ["Magha", "Ketu"],
  ["Purva Phalguni", "Venus"], ["Uttara Phalguni", "Sun"],
  ["Hasta", "Moon"], ["Chitra", "Mars"],
  ["Swati", "Rahu"], ["Vishakha", "Jupiter"],
  ["Anuradha", "Saturn"], ["Jyeshtha", "Mercury"],
  ["Mula", "Ketu"], ["Purva Ashadha", "Venus"],
  ["Uttara Ashadha", "Sun"], ["Shravana", "Moon"],
  ["Dhanishtha", "Mars"], ["Shatabhisha", "Rahu"],
  ["Purva Bhadrapada", "Jupiter"],
  ["Uttara Bhadrapada", "Saturn"],
  ["Revati", "Mercury"]
];

const signs = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn",
  "Aquarius", "Pisces"
];

for (const [index, [name, lord]] of nakshatras.entries()) {
  for (let pada = 1; pada <= 4; pada++) {
    test(`${name} - Pada ${pada}`, () => {
      const q = index * 4 + pada - 1;
      const start = q * 10 / 3;
      const end = (q + 1) * 10 / 3;

      for (const longitude of [
        start,
        (start + end) / 2,
        end - 1e-9
      ]) {
        assert.deepEqual(calculateNakshatra(longitude), {
          longitude,
          nakshatra: name,
          number: index + 1,
          pada,
          lord,
          zodiacSign: signs[Math.floor(q / 9)]
        });
      }
    });
  }
}

test("Known Taurus longitude examples", () => {
  assert.equal(calculateNakshatra(53).nakshatra, "Rohini");
  assert.equal(calculateNakshatra(53).pada, 4);
  assert.equal(calculateNakshatra(54).nakshatra, "Mrigashira");
  assert.equal(calculateNakshatra(54).pada, 1);
});

test("Rejects out-of-range longitudes", () => {
  for (const value of [-1, 360, 720]) {
    assert.throws(() => calculateNakshatra(value), RangeError);
  }
});

test("Rejects invalid input types and non-finite numbers", () => {
  for (const value of [
    null, undefined, "53", NaN, Infinity, -Infinity
  ]) {
    assert.throws(() => calculateNakshatra(value), TypeError);
  }
});
