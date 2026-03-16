# OSS Publication Readiness Review

Reviewed 2026-03-16 by a 5-agent team: Security Expert, OSS Maintainer, University Lecturer, Software Engineer, Marketer.

## CRITICAL (fix before publishing)

| # | Finding | Source | Action |
|---|---------|--------|--------|
| 1 | `.env` committed + not in `.gitignore` | Security, OSS | Add `.env` to `.gitignore`, `git rm --cached .env`, create `.env.example` |
| 2 | No `SECURITY.md` | OSS | Add responsible disclosure policy |
| 3 | CONTRIBUTING.md wrong clone URL | OSS | `uzh/div-uzh` -> `uzh-bf/div-uzh` |

## HIGH (strongly recommended before publishing)

| # | Finding | Source | Action |
|---|---------|--------|--------|
| 4 | 5 incorrect `edulicense` values | Lecturer | Fix Canva, Figma, Camtasia, Easel.ly (all should be `Yes`) |
| 5 | SlideShare factual error | Lecturer | Fix ownership (Scribd, not LinkedIn), remove "open-source" claim |
| 6 | Doodly pricing wrong | Lecturer | `Freemium` -> `Paid`/`Subscription` (no free plan exists) |
| 7 | Zero tests | Engineer | Add at least smoke tests before OSS launch |
| 8 | `reactStrictMode: false` + `eslint.ignoreDuringBuilds: true` | Engineer | Enable both |
| 9 | Dead rewrites/redirects in `next.config.js` | Engineer | Remove ~60 lines of non-functional config (incompatible with `output: 'export'`) |
| 10 | `package.json` missing OSS metadata | OSS, Marketer | Add `description`, `repository`, `author`, `homepage`, `license`, `keywords`, `bugs` |
| 11 | No Open Graph / social meta tags | Marketer | Add `og:title`, `og:description`, `og:image`, `twitter:card` to `_app.tsx` |
| 12 | README has no screenshot or demo link prominence | Marketer | Add hero screenshot, move `www.div.uzh.ch` link to top |
| 13 | No `CODE_OF_CONDUCT.md` | OSS | Add Contributor Covenant |

## MEDIUM (improve quality, not blockers)

| # | Finding | Source | Action |
|---|---------|--------|--------|
| 14 | External scripts without SRI | Security | Add integrity hashes to UZH-hosted scripts |
| 15 | Google reCAPTCHA privacy concern (GDPR/nDSG) | Security | Evaluate under privacy policy |
| 16 | `dangerouslySetInnerHTML` without `rehype-sanitize` | Security, Engineer | Add `rehype-sanitize` to MDX pipeline |
| 17 | Internal UZH endpoint `bf-tools.uzh.ch` in ContactPopup | OSS, Engineer | Document or make configurable |
| 18 | TODO + `@ts-ignore` + `as any` in ContactPopup.tsx | Engineer | Clean up before going public |
| 19 | Dead code: duplicate `simplesites` branch in `util.ts` | Engineer | Remove unreachable code at lines 134-139 |
| 20 | Redirect typo: `/de/lunchalks` -> `/de/lunchtalks` | Engineer | Fix (even though redirects are dead in export mode) |
| 21 | Icons LICENSE.md lacks copyright holder | OSS | Add preamble identifying licensor + attribution format |
| 22 | Tracking params in Photoshop & Camtasia URLs | Lecturer | Clean to canonical URLs |
| 23 | Trailing whitespace in Shiny App complexity field | Lecturer | Remove (could break filtering) |
| 24 | Inconsistent pricing taxonomy (6 variants) | Lecturer | Normalize to standard values |
| 25 | Export script doesn't remove locale-prefixed paths | Engineer | Add `/de/tools/`, `/en/tools/`, etc. to removal list |
| 26 | No CI security scanning (Dependabot/CodeQL) | Engineer | Add Dependabot config |
| 27 | LGPL-3.0 dep (sharp/libvips) | OSS | Document in README or THIRD_PARTY_LICENSES |
| 28 | Matomo config will affect forks | OSS | Document that forks should update/remove analytics |

## LOW (nice-to-have)

| # | Finding | Source | Action |
|---|---------|--------|--------|
| 29 | `.DS_Store` committed in components/ | Engineer | `git rm --cached` |
| 30 | ESLint config glob pattern incorrect | Engineer | Fix to `**/*.{jsx,tsx,js,ts}` |
| 31 | README value proposition is vague | Marketer | Rewrite opening paragraph |
| 32 | Tech stack section too terse | Marketer | Expand with 1-2 lines of context |
| 33 | Various pricing amounts likely outdated | Lecturer | Add "last reviewed" date or remove exact figures |
| 34 | BBC Sound Effects HTTP link | Lecturer | Change to HTTPS |
| 35 | Pixabay EN link points to German site | Lecturer | Fix to English URL |
| 36 | `save-svg-as-png` unmaintained (last update 2020) | Engineer | Monitor, consider alternative long-term |
| 37 | GitHub repo topics/description | Marketer, OSS | Set in repo settings |

## Passed (clean)

- Zero secrets in code or git history
- Zero dependency vulnerabilities (`pnpm audit` clean)
- No certificates/key files
- No internal IPs or staging URLs
- CI workflows use pinned actions, no secret leaks
- All deps MIT-compatible (LGPL only via dynamic linking)
- Perfect bilingual EN/DE parity (51 tools, 37 media)
- Content generally balanced and appropriate for university
- Dual-license boundary (MIT + CC BY-NC-ND 4.0) clearly communicated
- Build passes cleanly
- TypeScript `strict: true`
