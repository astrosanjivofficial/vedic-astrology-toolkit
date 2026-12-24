
# Vedic Astrology Toolkit

[![Automated Tests](https://github.com/astrosanjivofficial/vedic-astrology-toolkit/actions/workflows/tests.yml/badge.svg)](https://github.com/astrosanjivofficial/vedic-astrology-toolkit/actions/workflows/tests.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-green)
![Version](https://img.shields.io/badge/version-0.1.0-blue)

An open-source, dependency-free JavaScript toolkit for traditional Vedic astrology (Jyotish) calculations, educational applications and software development.

Maintained by Pandit Sanjiv Sharma (AstroSanjiv), a Vedic astrologer with over 30 years of experience.

## Project Mission

To provide transparent, documented and reproducible implementations of traditional Vedic astrology calculation rules that developers, educators and students can freely use and extend.

## Current Features

### Sade Sati Calculator

- Determines whether Sade Sati is active.
- Identifies all three traditional phases.
- Supports all twelve sidereal zodiac signs.
- Handles case-insensitive input and whitespace.
- Validates input and rejects invalid zodiac signs.

### Nakshatra Calculator

- Identifies all 27 Nakshatras.
- Calculates all 108 padas.
- Identifies the traditional Vimshottari planetary ruler.
- Determines the sidereal zodiac sign.
- Handles Nakshatra and pada boundaries.
- Validates numerical longitude inputs.

### Technical Features

- Unified public API.
- Individual module exports.
- Modern JavaScript ES modules.
- Zero external dependencies.
- Automated testing through GitHub Actions.
- MIT open-source licence.

## Getting Started

Requirements: Node.js 22 or later.

Clone the repository:

```bash
git clone https://github.com/astrosanjivofficial/vedic-astrology-toolkit.git
cd vedic-astrology-toolkit
```

## Usage

Create an `example.js` file in the repository root.

```javascript
import {
  calculateSadeSati,
  calculateNakshatra
} from "./src/index.js";

console.log(calculateSadeSati("Aries", "Pisces"));
console.log(calculateNakshatra(53));
```

Run the example:

```bash
node example.js
```

### Sade Sati Example Output

```javascript
{
  moonSign: "Aries",
  saturnSign: "Pisces",
  isActive: true,
  phase: 1,
  description: "Saturn is in the twelfth sign from the natal Moon."
}
```

### Nakshatra Example Output

```javascript
{
  longitude: 53,
  nakshatra: "Rohini",
  number: 4,
  pada: 4,
  lord: "Moon",
  zodiacSign: "Taurus"
}
```

## Public API

| Export | Description |
| --- | --- |
| calculateSadeSati | Determines Sade Sati status and phase |
| calculateNakshatra | Calculates Nakshatra, pada, ruler and sign |
| ZODIAC_SIGNS | Array of twelve zodiac signs |
| NAKSHATRAS | Array of twenty-seven Nakshatras |

The package also provides individual module exports for Sade Sati and Nakshatra calculations.

## Calculation Rules

### Sade Sati

| Saturn's position from natal Moon | Phase |
| --- | --- |
| Twelfth sign | Phase 1 |
| Same sign | Phase 2 |
| Second sign | Phase 3 |
| All other signs | Inactive |

Both input signs must use the sidereal zodiac.

### Nakshatra

The sidereal zodiac is divided into:

- 12 zodiac signs of 30 degrees each.
- 27 Nakshatras of 13 degrees 20 minutes each.
- 108 padas of 3 degrees 20 minutes each.

The calculator accepts a finite sidereal longitude from 0 degrees inclusive to 360 degrees exclusive.

## Automated Testing

Run the complete test suite:

```bash
npm test
```

### Verified Test Coverage

| Module | Automated tests |
| --- | ---: |
| Sade Sati | 147 |
| Nakshatra | 111 |
| Public API | 4 |
| Total | 262 |

All 262 tests passed in the verified GitHub Actions run on 24 December 2026.

The test suite covers zodiac combinations, Nakshatras, padas, planetary rulers, boundary conditions, input validation and package exports.

GitHub Actions automatically executes tests when changes are pushed to the main branch or pull requests target the main branch.

## Project Roadmap

- [x] Sade Sati Calculator
- [x] Nakshatra and Pada Calculator
- [x] Unified public API
- [x] Automated testing
- [x] Continuous integration
- [ ] Planetary Dignity Calculator
- [ ] Zodiac Longitude Utilities
- [ ] Vimshottari Dasha Utilities
- [ ] Browser-based interactive demonstrations
- [ ] Expanded API documentation
- [ ] First public software release

Roadmap features are planned and are not yet implemented.

## Limitations

The toolkit requires precomputed sidereal zodiac signs or longitudes.

It does not independently calculate astronomical planetary positions, birth charts, ayanamsha or planetary transit dates.

The project implements traditional astrological calculation rules for educational and software development purposes. Astrological interpretations are not scientifically established predictions.

Passing automated tests verifies the implemented calculation rules, not the predictive validity of astrology.

## Contributing

Contributions, bug reports, documentation improvements and constructive technical feedback are welcome.

Please open a GitHub issue to discuss substantial changes before submitting a pull request.

Contributions should include appropriate documentation and automated tests where applicable.

## Maintainer

Pandit Sanjiv Sharma (AstroSanjiv)

Vedic Astrologer and Spiritual Speaker

- Website: https://astrosanjiv.com
- YouTube: https://youtube.com/@AstroSanjiv
- GitHub: https://github.com/astrosanjivofficial

## License

This project is released under the MIT License.

See the [LICENSE](LICENSE) file for details.
