# Digital Visualizations

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Build](https://github.com/uzh-bf/div-uzh/actions/workflows/build.yml/badge.svg)](https://github.com/uzh-bf/div-uzh/actions/workflows/build.yml)
[![Lint](https://github.com/uzh-bf/div-uzh/actions/workflows/check-lint.yml/badge.svg)](https://github.com/uzh-bf/div-uzh/actions/workflows/check-lint.yml)
[![Types](https://github.com/uzh-bf/div-uzh/actions/workflows/check-types.yml/badge.svg)](https://github.com/uzh-bf/div-uzh/actions/workflows/check-types.yml)

Digital Visualizations is the public website for the Teaching Center of the Department of Finance at the University of Zurich. This repository contains the site's source code, content, and assets.

## Key points

### Website

The site is published at www.div.uzh.ch.

### Tech stack

Next.js, React, TypeScript, Tailwind CSS, MUI (Material UI), and MDX for content pages.

### Content

Site content and pages are stored as MDX files under the `content/` directory; static assets are in `public/`.

## Repository purpose

This repository is the canonical source for the public website. Editors and maintainers use it to author content, review changes, and deploy updates to the live site.

## Content editing and CMS

### Access

The project includes a Netlify CMS configuration to provide a web-based editing interface. Access to the CMS requires repository permissions.

### Workflow

Edits made via the CMS are committed to the `dev` branch and should be reviewed and merged before being published to the public site.

## Local development

### Install

Install dependencies with npm (yarn is not supported for local development in this project):

```bash
npm install
```

### Run

Start the development server with:

```bash
npm run dev
```

Open http://localhost:3000 after starting the dev server.

## Icons license and attribution

The icons included with the project (see `src/components/icons/collection/LICENSE.md`) are licensed under Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY‑NC‑ND 4.0).

- Follow the attribution and citation instructions in `src/components/icons/collection/LICENSE.md` when reusing these icons.
- These icons are not permitted for commercial use and may not be modified or redistributed in adapted form.

## Further information

For contribution guidelines, build scripts, or deployment details, see the repository files or contact the project maintainers.
