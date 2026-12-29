# Change Log

All notable changes to the "javascript--spidermonkey--run-button" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [Unreleased]

- Update dependencies to address security advisories.

## [0.1.50] - 2026-12-23

- Move publishing instructions from the README to contributor documentation.

## [0.1.49] - 2026-12-23

- Use shell integration to avoid duplicate command echoes in new terminals.

## [0.1.48] - 2026-12-23

- Wait for new terminals to be ready before running files, helping prevent duplicate command echoes.

## [0.1.47] - 2026-12-23

- Updated the Marketplace description to include TypeScript and Node.js.

## [0.1.46] - 2026-12-23

- Run TypeScript files with Node.js instead of requiring a global `tsx` installation.
- Switched Marketplace publishing from a personal access token to GitHub Actions trusted publishing.

## [0.1.45] - 2026-09-19

- Added a `prettier` JSONC snippet that scaffolds a `settings.json` with format-on-save using the Prettier extension.
- Updated `adm-zip` to 0.6.1 to resolve high severity symlink extraction and memory allocation advisories.

## [0.1.44] - 2026-08-13

- Updated the Windows SpiderMonkey installer to Firefox 140.13.0 ESR.
- Added SHA-256 verification for the downloaded Windows SpiderMonkey archive.
- Added CI, Dependabot updates, VSIX artifacts, and tag-based Marketplace publishing.
- Updated vulnerable dependencies and current VS Code extension test tooling.
- Corrected the Windows installation documentation.

## [0.1.39]

- Switched TypeScript runner from `ts-node` to `tsx`. Install with `npm i -g typescript tsx` (the global `ts-node` install is no longer required).