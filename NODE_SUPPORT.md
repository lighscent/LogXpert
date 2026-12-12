# Node.js Support Policy

## Minimum and recommended versions

| Node.js | Status (upstream) | LogXpert support |
| --- | --- | --- |
| 18 (Hydrogen) | EOL since March 2025 | Not supported |
| 20 (Iron) | EOL since March 2026 | Not supported |
| 22 (Jod) | LTS | **Minimum supported** |
| 24 (Krypton) | LTS (latest) | Fully supported |
| 26 | Current | Fully supported |

Source: [Node.js release schedule](https://nodejs.org/en/about/previous-releases).

## What this means

- **Minimum supported (`>=22`):** the package declares `engines: >=22` and installs and runs on Node.js 22 and newer. Versions below 22 are not supported.
- **EOL versions (18, 20):** upstream no longer ships fixes, including security patches, and this package does not support them. Please upgrade before reporting an issue.
- **Recommended (22 or 24):** Node.js 22 is the oldest supported LTS line; 24 is the latest LTS. For new projects, prefer 24.
- **CI:** every push and pull request is tested on **22, 24 and 26** (see `.github/workflows/ci.yml`). Versions outside this matrix are not verified automatically.

## Upgrading Node.js

Use a version manager ([Volta](https://volta.sh/), [fnm](https://github.com/Schniz/fnm) or [nvm](https://github.com/nvm-sh/nvm)) and pin the LTS line in production. Check the [release schedule](https://nodejs.org/en/about/previous-releases) to anticipate the next EOL.
