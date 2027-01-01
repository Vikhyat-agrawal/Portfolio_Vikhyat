# Verification results

## Local checks

| Check | Result |
| --- | --- |
| ESLint | Passed |
| TypeScript | Passed |
| Next.js production build | Passed |
| Development browser suite | 18 passed |
| Production browser suite | 18 passed |
| Résumé | Download link checked and supplied PDF copied with matching SHA-256 |
| Responsive layouts | Desktop, tablet and mobile screenshots reviewed |
| Themes and accessibility | Theme persistence, keyboard navigation, active links and mobile menu checked |
| WebGL unavailable | All routes rendered without client exceptions or hydration errors in the browser suite |

## Lighthouse

The local production homepage was measured with Lighthouse 13.9.1 using its mobile configuration and simulated throttling.

| Category | Score |
| --- | --- |
| Performance | 100 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

These are local measurements. Hosting, network conditions and future content may change the scores. Run `pnpm build` followed by `pnpm audit:local` to repeat the audit. Reports are saved in `test-results/lighthouse/`.

## Public links

The public portfolio, GitHub profile, company website, project repositories and linked demos returned HTTP 200 during the link check. The TaskNotes rose deployment was selected from its repository and returned HTTP 200.

LinkedIn returned HTTP 999 and LeetCode returned HTTP 403 to the automated check. Their supplied URLs are retained for manual verification. Run `node scripts/check-links.cjs` to check the public destinations again.

## Content review

The downloadable résumé is the supplied `Resume.pdf`, stored as `public/resume.pdf`. The file was copied without modifying its contents.

TaskNotes shows its public sign-in screen. The AI Research Assistant is described as a workspace interface prototype based on the inspected source. TravelMate usage figures are attributed to the supplied résumé and have not been independently benchmarked. Projects without available screenshots use diagrams based on their documentation.

No changes were pushed or deployed.

