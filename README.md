# Vikhyat Agrawal · Developer Portfolio

A responsive, multi-page portfolio for full-stack engineering and AI application development. Built with Next.js App Router, React, TypeScript and CSS with Tailwind’s base styles.

## Getting started

Use Node.js 22 or newer and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. The development server supports hot reload.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm lint` | Check application and test source |
| `pnpm typecheck` | Check TypeScript |
| `pnpm test` | Run browser tests at desktop, tablet and mobile sizes |
| `pnpm test:production` | Run the same browser tests against the production build |
| `pnpm build` | Create the production build |
| `pnpm start` | Serve the production build |
| `pnpm audit:local` | Run Lighthouse against the production build |

Browser tests use installed Chrome or Edge on Windows. On other systems, install Chromium with `pnpm exec playwright install chromium` or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to a compatible browser. The Lighthouse audit can use `CHROME_PATH` on any platform. Test screenshots and audit reports are written to the ignored `test-results` directory.

## Content and structure

- `data/portfolio.json` contains the profile, education, experience, skills, credentials and project case studies.
- `data/portfolio.ts` defines the TypeScript content model.
- `app/` contains the pages, metadata, sitemap and robots configuration.
- `components/` contains navigation, theme switching and reusable portfolio views.
- `lib/seo.ts` builds page-specific metadata.
- `public/images/` contains optimized portraits, project previews and the social image.
- `public/resume.pdf` is the downloadable résumé.
- `tests/` contains browser checks for navigation, themes, routes, downloads and rendering without WebGL.

Project details are generated from the content file. Add a project with a unique slug and the required case-study fields to create its page and sitemap entry. Update the first three projects to change the homepage selection. All essential content is server-rendered and works without WebGL.

## Images and résumé

The portrait and TravelMate screenshot come from the existing repository. TaskNotes, AI Research Assistant and PulseDesk previews were captured from their public demo pages. The TaskNotes preview shows its sign-in screen. FinTrack Pro screenshots came from its repository documentation. Projects without a public screenshot use a labeled system overview based on their documentation.

To regenerate image derivatives on Windows, install Pillow and run the following. The script uses the retained source images and system fonts.

```sh
python scripts/generate-assets.py
```

The download uses the supplied résumé at `public/resume.pdf`. Replace this file when the résumé changes. The optional generator creates a separate draft from the portfolio data and leaves the download untouched. To generate a draft, install ReportLab and run the following.

```sh
python scripts/generate-resume.py
```

The optional `scripts/capture-previews.cjs` captures public demo interfaces using Playwright. Review each capture before using it. No accounts or credentials are required.

## Verification

The recorded local results and link-check limitations are in [docs/verification.md](docs/verification.md).

Run the following before publishing.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:production
pnpm audit:local
```

The project links to the working TaskNotes deployment recorded in its repository. TravelMate usage figures are attributed to the supplied résumé and have not been independently benchmarked. AI Research Assistant is described as an interface prototype where source code does not establish a working research backend. No certificate verification links or telephone numbers are published.

## Contact email

The **Contact Vikhyat** and **Let’s connect** sections open the contact form at `/contact#message`. When SMTP is configured, the server sends messages to the portfolio email address. Replies go to the visitor’s email. Without SMTP settings, the form opens the visitor’s email app with a draft.

Copy `.env.example` to `.env.local` and fill in the SMTP values supplied by your email provider. Set the same variables in your hosting environment for production.

The local configuration has been prefilled for the portfolio’s Gmail address. Set `SMTP_PASS` privately in `.env.local` to an eligible Google app password. Google requires 2-Step Verification for app passwords and some accounts cannot create them. See [Google’s app-password guidance](https://support.google.com/mail/answer/185833) and [SMTP settings](https://support.google.com/mail/answer/7104828).

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | Server port, commonly 587 for STARTTLS or 465 for implicit TLS |
| `SMTP_SECURE` | Set to `true` for implicit TLS, or `false` for STARTTLS |
| `SMTP_USER` | SMTP authentication username |
| `SMTP_PASS` | SMTP password or provider-issued application password |
| `SMTP_FROM` | Authorized sender email address, defaults to `SMTP_USER` |
| `CONTACT_EMAIL` | Optional destination address, defaults to the portfolio email |
| `CONTACT_TRUST_PROXY` | Set to `true` only behind a trusted proxy that overwrites forwarded addresses |

Keep credentials server-side. Never prefix SMTP secrets with `NEXT_PUBLIC_` or commit `.env.local`. STARTTLS is required when implicit TLS is disabled. The form validates input, checks request origin, uses a honeypot and limits attempts per server instance. For a multi-instance deployment, add a shared rate limiter at the hosting or proxy layer.

After building, run `pnpm test:smtp` to test the form against a local SMTP sink. This test sends no external email.

## Deployment

The existing Vercel workflow can continue to use this repository. Select the Next.js preset, use `pnpm install --frozen-lockfile` for installation and `pnpm build` for the build command. SMTP variables are optional for the portfolio and required for direct form delivery. Update the site URL in `data/portfolio.json` if the production domain changes so canonical URLs, structured data and the sitemap remain correct.

Deployment and pushing changes require the owner’s approval.

