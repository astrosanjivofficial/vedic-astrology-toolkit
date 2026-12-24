
/**
 * Vedic Astrology Toolkit
 * Nakshatra Calculator
 *
 * Author: Pandit Sanjiv Sharma (AstroSanjiv)
 * Website: https://astrosanjiv.com
 * License: MIT
 */

import { ZODIAC_SIGNS } from "./sade-sati.js";

export const NAKSHATRAS = Object.freeze([
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira",
  "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha",
  "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra",
  "Swati", "Vishakha", "Anuradha", "Jyeshtha", "Mula",
  "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishtha",
  "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada",
  "Revati"
]);

const LORDS = Object.freeze([
  "Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu",
  "Jupiter", "Saturn", "Mercury"
]);

export function calculateNakshatra(longitude) {
  if (
    typeof longitude !== "number" ||
    !Number.isFinite(longitude)
  ) {
    throw new TypeError("Longitude must be a finite number.");
  }

  if (longitude < 0 || longitude >= 360) {
    throw new RangeError("Longitude must be in [0, 360).");
  }

  // Each pada begins at a multiple of 10/3 degrees.
  // Direct boundary comparisons avoid division rounding errors.

  let quarter = 107;

  while (longitude < (quarter * 10) / 3) {
    quarter--;
  }

  const index = Math.floor(quarter / 4);

  return {
    longitude,
    nakshatra: NAKSHATRAS[index],
    number: index + 1,
    pada: (quarter % 4) + 1,
    lord: LORDS[index % 9],
    zodiacSign: ZODIAC_SIGNS[Math.floor(longitude / 30)]
  };
}
