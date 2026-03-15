# Open-Source Readiness Plan

## Context

The div-uzh repository (Digital Visualizations website for the UZH Teaching Center) is being prepared for open-source release. Several steps have already been completed. This plan covers the remaining tasks: migrating to pnpm, removing legacy GitLab/CMS infrastructure, adding GitHub links to the UI, creating contribution templates, and a CONTRIBUTING.md.

## What's Already Done

- MIT license with icon exclusion (CC BY-NC-ND 4.0) — commit `d1ecfd7`
- Critical package updates (Next.js 16, React 19, MUI 7) — commit `48eae99`
- Lockfile regenerated — commit `884805c`
- README updated — commit `ec50c12`

---

## Phase 1: Migrate to pnpm + Remove Legacy Infrastructure

### 1.1 Update `package.json`

- Add Volta config (replacing `.nvmrc`):
  ```json
  "volta": {
    "node": "22.16.0",
    "pnpm": "10.12.1"
  }
  ```
  (Use actual installed versions — run `node --version` and `pnpm --version` to confirm)
- Add `"packageManager": "pnpm@10.12.1"` top-level field (for CI `pnpm/action-setup` compatibility)
- Update `engines`: remove `"npm": "=11"`, keep `"node": "=22"`
- Move `overrides` → `pnpm.overrides`:
  ```json
  "pnpm": {
    "overrides": {
      "@types/react": "19.2.14",
      "@types/react-dom": "19.2.3"
    }
  }
  ```
  Remove top-level `overrides`.

### 1.2 Replace npm-run-all with npm-run-all2

- Remove `npm-run-all` from devDependencies
- Add `npm-run-all2` as devDependency
- No script changes needed (same binary names: `npm-run-all`, `run-s`, `run-p`)

### 1.3 Remove Netlify CMS

- Delete `public/admin/` directory (contains `config.yml` and `index.html`)
- Remove `netlify-cms-proxy-server` from devDependencies
- Update `dev` script: change from `npm-run-all --parallel dev:cms dev:next` to just `next dev`
- Remove `dev:cms` script entirely
- Update `export` script: remove `rm -r ./out/admin` since admin dir won't exist

### 1.4 Generate pnpm lockfile

- Delete `package-lock.json` and `node_modules/`
- Delete `.nvmrc` (replaced by Volta config in package.json)
- Run `pnpm install` to generate `pnpm-lock.yaml`
- Verify: `pnpm run build` and `pnpm run check`

### 1.5 Update GitHub Actions workflows

All four workflow files need the same changes:
- `.github/workflows/build.yml`
- `.github/workflows/check-format.yml`
- `.github/workflows/check-lint.yml`
- `.github/workflows/check-types.yml`

For each:
1. Update `actions/checkout@v3` → `@v4`
2. Add `pnpm/action-setup@v4` step **before** `actions/setup-node` (reads `packageManager` from package.json automatically)
3. Update `actions/setup-node@v3` → `@v4`, change `cache: 'npm'` → `cache: 'pnpm'`
4. Change `npm ci` → `pnpm install --frozen-lockfile`
5. Change `npm run <script>` → `pnpm run <script>`

Example (build.yml):
```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Install pnpm
        uses: pnpm/action-setup@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Run build
        run: pnpm run build
```

### 1.6 Delete `.gitlab-ci.yml`

### 1.7 Update `.gitignore`

Add under debug section:
```
pnpm-debug.log*
```

### 1.8 Update `README.md`

- Change dev instructions: `npm install` → `pnpm install`, `npm run dev` → `pnpm dev`
- Remove note about yarn not being supported
- Mention Volta for automatic Node/pnpm version management

---

## Phase 2: Add GitHub Link to Footer and About Page

### 2.1 Add i18n translation keys

**Files:** `i18n/en.ts`, `i18n/de.ts`

Add to `footer` object:
```typescript
githubLink: 'GitHub',
```

### 2.2 Add GitHub link to footer bottom bar

**File:** `src/components/footer/PageFooter.tsx`

- Import `GitHub` from `@mui/icons-material/GitHub`
- Add after the contact Typography element, using the existing `|` separator pattern:
```tsx
{' '}
|{' '}
<Link
  passHref
  href="https://github.com/uzh-bf/div-uzh"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    color: '#F088A5',
    textDecoration: 'none',
    cursor: 'pointer',
  }}
>
  <GitHub sx={{ fontSize: '1em', verticalAlign: 'middle', marginRight: '2px' }} />
  {t('footer.githubLink')}
</Link>
```

### 2.3 Add GitHub link to about page

**Files:**
- `content/simplesites/ueber-das-projekt.en.mdx` — append to Project Overview content:
  `The source code for this website is available on [GitHub](https://github.com/uzh-bf/div-uzh).`
- `content/simplesites/ueber-das-projekt.de.mdx` — append:
  `Der Quellcode dieser Website ist auf [GitHub](https://github.com/uzh-bf/div-uzh) verfügbar.`

---

## Phase 3: Issue/PR Templates and CONTRIBUTING.md

### 3.1 Create issue template for new tool requests

**File:** `.github/ISSUE_TEMPLATE/new-tool-request.yml`

YAML-based issue form with fields matching the tool content model (`content/toolpages/*.mdx`):
- Tool name, URL, description (required)
- Complexity (Low/Medium/High)
- Platforms (macOS/Windows/Linux/iOS/Android)
- Pricing (Free/Freemium/Paid)
- Software type (Online-Tool/Software-App/Code-Based)
- Additional context

### 3.2 Create bug report template

**File:** `.github/ISSUE_TEMPLATE/bug-report.yml`

Simple structured form: description, steps to reproduce, expected vs actual behavior, screenshots.

### 3.3 Create PR template

**File:** `.github/PULL_REQUEST_TEMPLATE.md`

Sections: Summary, Type of Change (checkboxes), specific checklist for new tool/media entries (both language files, required frontmatter, screenshot), general checklist (`pnpm run check`, `pnpm run build`, test both locales).

### 3.4 Create CONTRIBUTING.md

**File:** `CONTRIBUTING.md`

Sections:
1. **Getting Started** — prerequisites (Node 22 via Volta, pnpm auto-installed), clone, `pnpm install`, `pnpm dev`
2. **Adding a New Tool** — create both `.en.mdx` and `.de.mdx` in `content/toolpages/`, required frontmatter fields (see `content/toolpages/canva.en.mdx` as example), add screenshot to `public/assets/`, add filter attributes
3. **Adding a New Media Entry** — same pattern in `content/mediapages/`
4. **Code Changes** — run `pnpm run check` before submitting
5. **Pull Request Process** — PR against `dev` branch, fill out PR template

---

## Critical Files Summary

| File | Action |
|------|--------|
| `package.json` | Volta config, packageManager, pnpm overrides, remove CMS deps/scripts, replace npm-run-all |
| `.nvmrc` | Delete (replaced by Volta in package.json) |
| `package-lock.json` | Delete (replaced by pnpm-lock.yaml) |
| `.gitlab-ci.yml` | Delete |
| `public/admin/config.yml` | Delete |
| `public/admin/index.html` | Delete |
| `.github/workflows/build.yml` | Update for pnpm |
| `.github/workflows/check-format.yml` | Update for pnpm |
| `.github/workflows/check-lint.yml` | Update for pnpm |
| `.github/workflows/check-types.yml` | Update for pnpm |
| `.gitignore` | Add pnpm debug log |
| `README.md` | Update dev instructions for pnpm/Volta |
| `src/components/footer/PageFooter.tsx` | Add GitHub link |
| `i18n/en.ts` | Add githubLink translation |
| `i18n/de.ts` | Add githubLink translation |
| `content/simplesites/ueber-das-projekt.en.mdx` | Add GitHub link to content |
| `content/simplesites/ueber-das-projekt.de.mdx` | Add GitHub link to content |
| `.github/ISSUE_TEMPLATE/new-tool-request.yml` | Create |
| `.github/ISSUE_TEMPLATE/bug-report.yml` | Create |
| `.github/PULL_REQUEST_TEMPLATE.md` | Create |
| `CONTRIBUTING.md` | Create |

---

## Verification

After all changes:
1. `pnpm install` — lockfile generates cleanly
2. `pnpm run build` — static export succeeds
3. `pnpm run check` — types, format, lint all pass
4. `pnpm dev` — dev server starts, site loads at localhost:3000
5. Verify footer shows GitHub link in bottom bar (both locales)
6. Verify about page shows GitHub link in project overview (both locales)
7. Verify `public/admin/` no longer exists in build output
8. Push to a branch and verify GitHub Actions workflows run successfully with pnpm

---

## Progress Checklist

### Previously Completed
- [x] Add MIT license (with icon exclusion for CC BY-NC-ND 4.0)
- [x] Update critical packages (Next.js 16, React 19, MUI 7)
- [x] Regenerate lockfile (drop invalid indirect deps)
- [x] Update README

### Phase 1: pnpm Migration + Cleanup
- [ ] Update `package.json`: add Volta config, `packageManager` field
- [ ] Update `package.json`: move `overrides` → `pnpm.overrides`, update `engines`
- [ ] Replace `npm-run-all` with `npm-run-all2`
- [ ] Remove Netlify CMS: delete `public/admin/`, remove `netlify-cms-proxy-server`, update scripts
- [ ] Delete `.nvmrc`
- [ ] Delete `package-lock.json`
- [ ] Generate `pnpm-lock.yaml` (`pnpm install`)
- [ ] Update `.github/workflows/build.yml` for pnpm
- [ ] Update `.github/workflows/check-format.yml` for pnpm
- [ ] Update `.github/workflows/check-lint.yml` for pnpm
- [ ] Update `.github/workflows/check-types.yml` for pnpm
- [ ] Delete `.gitlab-ci.yml`
- [ ] Update `.gitignore` (add pnpm debug log)
- [ ] Update `README.md` (pnpm/Volta instructions)
- [ ] Verify: `pnpm run build` succeeds
- [ ] Verify: `pnpm run check` passes

### Phase 2: GitHub Link
- [ ] Add `githubLink` translation key to `i18n/en.ts` and `i18n/de.ts`
- [ ] Add GitHub icon + link to footer (`src/components/footer/PageFooter.tsx`)
- [ ] Add GitHub repo link to about page EN (`content/simplesites/ueber-das-projekt.en.mdx`)
- [ ] Add GitHub repo link to about page DE (`content/simplesites/ueber-das-projekt.de.mdx`)
- [ ] Verify: footer and about page render correctly in both locales

### Phase 3: Contribution Infrastructure
- [ ] Create `.github/ISSUE_TEMPLATE/new-tool-request.yml`
- [ ] Create `.github/ISSUE_TEMPLATE/bug-report.yml`
- [ ] Create `.github/PULL_REQUEST_TEMPLATE.md`
- [ ] Create `CONTRIBUTING.md`

### Phase 4: AI Tools Extension

Extend the catalog to support AI-powered tools. Strategy: **additive (option A)** — AI tools are regular entries in `content/toolpages/` with new optional frontmatter fields. Long-term goal is a full pivot (option C) to rebrand the catalog as "digital tools for teaching," but that is out of scope for now.

#### New optional frontmatter fields

| Field | Type | Description |
|-------|------|-------------|
| `aiCapabilities` | string (free text) | Comma-separated AI features, e.g. "text generation, image generation, chatbot". Free text because AI capabilities evolve too fast for a fixed list. |
| `dataPrivacy` | enum | `No training on input` \| `Opt-out available` \| `Input used for training` \| `Unknown` |
| `aiHosting` | string[] | Where the AI is hosted/data processed: `Local / On-Premise`, `Switzerland`, `EU`, `US`, `China`, `Other` |

#### Tasks

- [ ] Add `aiCapabilities`, `dataPrivacy`, `aiHosting` to the TypeScript tool type (all optional)
- [ ] Update tool frontmatter parsing to read the new fields
- [ ] Add AI-related filter dimensions to the tool filter sidebar (derive from new fields or `filterAttributes`)
- [ ] Add at least one sample AI tool entry (both `.en.mdx` and `.de.mdx`) to validate
- [ ] Update `CONTRIBUTING.md` with the new optional AI frontmatter fields
- [ ] Verify existing non-AI tool pages are unaffected (`pnpm run check`, `pnpm run build`)

### Final Verification
- [ ] Full build succeeds (`pnpm run build`)
- [ ] All checks pass (`pnpm run check`)
- [ ] Dev server works (`pnpm dev`)
- [ ] GitHub Actions workflows pass on push
