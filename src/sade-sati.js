
/**
 * Vedic Astrology Toolkit
 * Sade Sati Calculator
 *
 * Author: Pandit Sanjiv Sharma (AstroSanjiv)
 * Website: https://astrosanjiv.com
 * License: MIT
 *
 * Uses sidereal zodiac signs.
 */

export const ZODIAC_SIGNS = Object.freeze([
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces"
]);

function signIndex(sign) {
  if (typeof sign !== "string") {
    throw new TypeError("Zodiac sign must be a string.");
  }

  const index = ZODIAC_SIGNS.findIndex(
    name => name.toLowerCase() === sign.trim().toLowerCase()
  );

  if (index === -1) {
    throw new RangeError(`Invalid zodiac sign: ${sign}`);
  }

  return index;
}

/**
 * Determines Sade Sati status and phase.
 *
 * @param {string} moonSign - Natal sidereal Moon sign.
 * @param {string} saturnSign - Transit sidereal Saturn sign.
 * @returns {object} Sade Sati calculation result.
 */

export function calculateSadeSati(moonSign, saturnSign) {
  const moon = signIndex(moonSign);
  const saturn = signIndex(saturnSign);

  const offset = (saturn - moon + 12) % 12;

  const phase =
    offset === 11 ? 1 :
    offset === 0 ? 2 :
    offset === 1 ? 3 : 0;

  const descriptions = [
    "Sade Sati is not active.",
    "Saturn is in the twelfth sign from the natal Moon.",
    "Saturn is in the natal Moon sign.",
    "Saturn is in the second sign from the natal Moon."
  ];

  return {
    moonSign: ZODIAC_SIGNS[moon],
    saturnSign: ZODIAC_SIGNS[saturn],
    isActive: phase !== 0,
    phase,
    description: descriptions[phase]
  };
}

