
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  ZODIAC_SIGNS,
  NAKSHATRAS,
  calculateSadeSati,
  calculateNakshatra
} from "vedic-astrology-toolkit";

import {
  calculateSadeSati as sadeSatiModule
} from "vedic-astrology-toolkit/sade-sati";

import {
  calculateNakshatra as nakshatraModule
} from "vedic-astrology-toolkit/nakshatra";

test("Public API exports zodiac and Nakshatra constants", () => {
  assert.equal(ZODIAC_SIGNS.length, 12);
  assert.equal(NAKSHATRAS.length, 27);
  assert.ok(Object.isFrozen(ZODIAC_SIGNS));
  assert.ok(Object.isFrozen(NAKSHATRAS));
});

test("Public API exposes functional Sade Sati calculator", () => {
  const result = calculateSadeSati("Aries", "Pisces");

  assert.equal(result.isActive, true);
  assert.equal(result.phase, 1);
});

test("Public API exposes functional Nakshatra calculator", () => {
  const result = calculateNakshatra(53);

  assert.equal(result.nakshatra, "Rohini");
  assert.equal(result.pada, 4);
  assert.equal(result.lord, "Moon");
  assert.equal(result.zodiacSign, "Taurus");
});

test("Individual package exports match unified API", () => {
  assert.equal(calculateSadeSati, sadeSatiModule);
  assert.equal(calculateNakshatra, nakshatraModule);
});
