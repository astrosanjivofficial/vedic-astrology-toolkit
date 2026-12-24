
# Vedic Astrology Toolkit

[![Automated Tests](https://github.com/astrosanjivofficial/vedic-astrology-toolkit/actions/workflows/tests.yml/badge.svg)](https://github.com/astrosanjivofficial/vedic-astrology-toolkit/actions/workflows/tests.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-green)
![Version](https://img.shields.io/badge/version-0.1.0-blue)

An open-source, dependency-free JavaScript toolkit for traditional Vedic astrology (Jyotish) calculations, educational applications and software development.

Developed by Pandit Sanjiv Sharma (AstroSanjiv), a Vedic astrologer with over 30 years of experience.

## Project Mission

To provide transparent, documented and reproducible implementations of traditional Vedic astrology calculation rules that developers, educators and students can freely use and extend.

## Current Features

### Sade Sati Calculator

- Determines Sade Sati status.
- Identifies all three traditional phases.
- Supports all twelve sidereal zodiac signs.
- Handles case-insensitive input.
- Validates input and rejects invalid zodiac signs.
- Requires no external dependencies.

## Getting Started

Requirements: Node.js 22 or later.

Clone the repository:

```bash
git clone https://github.com/astrosanjivofficial/vedic-astrology-toolkit.git
cd vedic-astrology-toolkit
```

## Usage

```javascript
import { calculateSadeSati } from "./src/sade-sati.js";

const result = calculateSadeSati("Aries", "Pisces");

console.log(result);
```

Expected output:

```javascript
{
  moonSign: "Aries",
  saturnSign: "Pisces",
  isActive: true,
  phase: 1,
  description: "Saturn is in the twelfth sign from the natal Moon."
}
```

## Sade Sati Calculation Rules

| Saturn's position from natal Moon | Phase |
| --- | --- |
| Twelfth sign | Phase 1 |
| Same sign | Phase 2 |
| Second sign | Phase 3 |
| All other signs | Inactive |

Both input signs must be based on the sidereal zodiac.

## Automated Testing

Run the complete test suite:

```bash
npm test
```

The initial test suite contains 147 automated tests, including:

- All 144 Moon and Saturn sign combinations.
- All three Sade Sati phases.
- Zodiac boundary conditions.
- Case and whitespace normalization.
- Invalid input validation.

Automated tests run through GitHub Actions whenever changes are pushed to the main branch or pull requests target the main branch.

## Project Roadmap

- [x] Sade Sati Calculator
- [x] Comprehensive automated tests
- [x] Continuous integration
- [ ] Nakshatra Calculator
- [ ] Zodiac Longitude Utilities
- [ ] Planetary Dignity Calculator
- [ ] Vimshottari Dasha Utilities
- [ ] Browser-based examples
- [ ] Expanded API documentation

Roadmap features are planned and are not yet implemented.

## Limitations

The current calculator requires precomputed sidereal zodiac signs. It does not independently calculate astronomical planetary positions, birth charts, ayanamsha or planetary transit dates.

This toolkit implements traditional astrological rules for educational and software development purposes. Astrological interpretations are not scientifically established predictions.

## Contributing

Contributions, bug reports, documentation improvements and constructive technical feedback are welcome.

Please open a GitHub issue to discuss substantial changes before submitting a pull request.

All contributions should include appropriate documentation and automated tests where applicable.

## Maintainer

Pandit Sanjiv Sharma (AstroSanjiv)

Vedic Astrologer and Spiritual Speaker

- Website: https://astrosanjiv.com
- YouTube: https://youtube.com/@AstroSanjiv
- GitHub: https://github.com/astrosanjivofficial

## License

This project is released under the MIT License.

See the [LICENSE](LICENSE) file for details.
