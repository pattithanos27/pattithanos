# Patti Thanos Professional Portfolio

A static, accessible professional portfolio built with Next.js App Router,
React, TypeScript, and Tailwind CSS.

## Requirements

- Node.js 26 LTS (npm is included)
- Git for local version control

The exported site has no database, contact form, authentication, or production
runtime server. Contact details are informational links, and the AI walkthrough
is a client-side simulation using synthetic data.

## Development

```powershell
npm ci
.\start-server.ps1
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). Stop the local server with:

```powershell
.\stop-server.ps1
```

The scripts use a PID file under `.next/`, refuse to stop unrelated processes,
and write server output to ignored log files in `.next/`. If PowerShell blocks
the scripts under your execution policy, run them with a per-command bypass:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\start-server.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\stop-server.ps1
```

## Validation and static build

```powershell
npm run lint
npm test
npm run typecheck
npm run build
```

The production build is exported to `out/`. Deploy the contents of that folder
to any static hosting provider that serves HTML, CSS, JavaScript, and image
assets. No Node.js server is required in production.

## Content updates

- Update verified career, skill, contact, and project content in
  `src/data/portfolio.ts`.
- Update page-specific editorial copy in the corresponding `src/app/**/page.tsx`
  file.
- The home banner and selected portraits are copied from `assets/` into
  `public/images/`. Place other approved, optimized public images there.
- The approved resume PDF is copied to `public/downloads/` and linked from the
  Resume page. It contains no reference names or contact details.

Content changes are version-controlled locally and take effect after rebuilding
and redeploying the static site.

## Privacy and project details

Public contact information is sourced from the supplied resume, as approved.
Reference names and contact details are excluded. Project summaries are
generalized and contain no customer data, internal prompts, source code,
proprietary architecture, or unapproved outcomes. The AI demonstration is
explicitly labeled as simulated and does not call an AI or email service.

## GitHub repository

This project is hosted at
[github.com/pattithanos27/pattithanos](https://github.com/pattithanos27/pattithanos).
The local `main` branch uses that repository as its `origin` remote.
