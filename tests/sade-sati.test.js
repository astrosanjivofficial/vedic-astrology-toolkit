
import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateSadeSati } from "../src/sade-sati.js";

const phases = {
  Aries: ["Pisces", "Aries", "Taurus"],
  Taurus: ["Aries", "Taurus", "Gemini"],
  Gemini: ["Taurus", "Gemini", "Cancer"],
  Cancer: ["Gemini", "Cancer", "Leo"],
  Leo: ["Cancer", "Leo", "Virgo"],
  Virgo: ["Leo", "Virgo", "Libra"],
  Libra: ["Virgo", "Libra", "Scorpio"],
  Scorpio: ["Libra", "Scorpio", "Sagittarius"],
  Sagittarius: ["Scorpio", "Sagittarius", "Capricorn"],
  Capricorn: ["Sagittarius", "Capricorn", "Aquarius"],
  Aquarius: ["Capricorn", "Aquarius", "Pisces"],
  Pisces: ["Aquarius", "Pisces", "Aries"]
};

for (const [moon, activeSigns] of Object.entries(phases)) {
  for (const saturn of Object.keys(phases)) {
    test(`${moon} Moon / ${saturn} Saturn`, () => {
      const expected = activeSigns.indexOf(saturn) + 1;
      const result = calculateSadeSati(moon, saturn);

      assert.equal(result.phase, expected);
      assert.equal(result.isActive, expected !== 0);
      assert.equal(result.moonSign, moon);
      assert.equal(result.saturnSign, saturn);
    });
  }
}

test("Normalizes case and whitespace", () => {
  const result = calculateSadeSati(" aries ", " PISCES ");

  assert.equal(result.phase, 1);
  assert.equal(result.moonSign, "Aries");
  assert.equal(result.saturnSign, "Pisces");
});

test("Rejects invalid zodiac signs", () => {
  assert.throws(
    () => calculateSadeSati("Unknown", "Aries"),
    RangeError
  );

  assert.throws(
    () => calculateSadeSati("Aries", ""),
    RangeError
  );
});

test("Rejects non-string inputs", () => {
  assert.throws(
    () => calculateSadeSati(null, "Aries"),
    TypeError
  );

  assert.throws(
    () => calculateSadeSati("Aries", 3),
    TypeError
  );
});
