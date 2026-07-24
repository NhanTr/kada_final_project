# Repository Guidelines

## Project Structure & Module Organization

This repository is currently a content-oriented scaffold. Keep files in the area that matches their purpose:

- `brand/`: brand guidelines, logos, palettes, and reusable identity assets.
- `Content/`: standard written content and campaign copy.
- `ContentViral/`: experimental or short-form content intended for viral distribution.
- `Videos/`: video sources, scripts, captions, and related production assets.
- `web/app/`: future website application code.
- `web/content/`: content consumed by the website.

The existing `tmp.txt` files are placeholders that preserve otherwise empty directories. Remove a placeholder when real files are added to its directory. Avoid committing generated exports or large raw media unless the repository adopts Git LFS.

## Build, Test, and Development Commands

No build system, package manifest, or automated test suite is configured yet. For repository-level checks, use:

```powershell
git status --short
rg --files
```

The first command reviews pending changes; the second lists repository files. When application tooling is introduced under `web/`, document its install, development, build, lint, and test commands here and commit the relevant lockfile.

## Coding Style & Naming Conventions

Use UTF-8 text, Markdown for documentation, and two-space indentation for JSON or YAML. Prefer descriptive, lowercase kebab-case filenames, such as `product-launch-brief.md` or `homepage-hero.png`. Keep source code names consistent with the conventions of the chosen framework. Do not mix application code with editorial content.

Before committing, remove temporary exports, check spelling, and ensure links and asset paths are relative. If formatters or linters are added, run them on all changed files.

## Testing Guidelines

There are no tests or coverage requirements today. Review content for accuracy, rendering, broken links, and correct asset references. For web changes, include automated tests alongside the feature once a framework is selected; use clear names such as `homepage.spec.ts`.

## Commit & Pull Request Guidelines

Recent history uses short Conventional Commit-style subjects, for example `feat: files`. Continue with imperative messages such as `feat: add campaign assets`, `fix: correct homepage copy`, or `docs: update contributor guide`.

Pull requests should describe the purpose and scope, list validation performed, and link any relevant issue. Include screenshots or preview links for visual web, brand, or content changes. Keep unrelated changes in separate pull requests and call out large or binary files explicitly.
