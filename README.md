# Patti Thanos Professional Portfolio

A static, accessible professional portfolio built with Next.js App Router,
React, TypeScript, and Tailwind CSS.

## Requirements

- Node.js 26 LTS (npm is included)
- Git for local version control

The site has no database, contact form, authentication, or runtime server.
Contact details are informational links, and the AI walkthrough is a
client-side simulation using synthetic data.

## Development

```powershell
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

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
- Place approved, optimized public images in `public/images/`.
- The resume page intentionally does not link the supplied PDF. Add a download
  only after a refreshed PDF without references is approved.

Content changes are version-controlled locally and take effect after rebuilding
and redeploying the static site.

## Privacy and project details

Public contact information is sourced from the supplied resume, as approved.
References are excluded. Project summaries are generalized and contain no
customer data, internal prompts, source code, proprietary architecture, or
unapproved outcomes. The AI demonstration is explicitly labeled as simulated
and does not call an AI or email service.

## Local Git

This project uses a local Git repository. No remote repository is configured.
