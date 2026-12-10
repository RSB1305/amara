# Cloudflare Workers deployment runbook

Read the [ADR](adr/001-workers-static-assets.md), the [migration report](CLOUDFLARE-WORKERS-MIGRATION.md)
and the [separate domain runbook](CLOUDFLARE-WORKERS-CUTOVER.md) together.

## Local build and verification

Use Node from `.nvmrc` and the lockfile. The canonical build origin is always
`https://amara-lodging.es`, including for previews. Preview indexing is controlled
by HTTP headers. On Windows PowerShell, run these from the dedicated worktree.

```powershell
npm ci
$env:ASTRO_TELEMETRY_DISABLED = '1'
$env:PUBLIC_SITE_URL = 'https://amara-lodging.es'
npm run workers:build
npm run test:contracts
npm run test:workers
npm exec -- wrangler deploy --env staging --dry-run --outdir .wrangler/bundle
```

`npm run workers:build` runs the Astro build and its policies, then prepares the
Workers upload. When validating an already completed Astro build, use
`npm run workers:prepare` once. `npm run dev` remains the Astro authoring server.
Use `npm exec -- wrangler dev --env staging` for the integrated local site.
The automated Workers suite starts `workerd` itself and intercepts its provider
fetches, using only synthetic bookings and keys. Run the existing browser suite
in CI. A failing CI browser job can be reproduced in a separate clean checkout.

## Workers staging

Staging is `amara-lodging-migration-staging`, a separate named Worker environment.
Its public hostname is assigned on the account's existing `workers.dev` subdomain.
Version URLs are disabled; the static header rule covers the account's two-label
`workers.dev` URLs. The Worker adds `noindex` to its generated responses on
non-production origins. GA4 on the Astro site is gated to the apex by the
existing analytics consent script.

A Cloudflare operator can inspect their account access with
`npm exec -- wrangler whoami`. After the checks above and a staging deployment
decision, run:

```powershell
npm exec -- wrangler deploy --env staging
```

Record the URL and Worker version. On that origin, verify a homepage and locale
route, a real 404, a versioned asset, a localized access page, a guest document
without a session, and a booking API error. Staging without provider credentials
returns controlled unavailability on provider-backed endpoints. The offline
integration suite covers the corresponding success flows with mocks.

GitHub Actions is the CI gate. Workers Builds can automate branch previews with
its own settings and build-minute budget. Keep production deployment triggers
disabled during this migration. Use the existing GitHub gate and the explicit
staging command for release candidates. If a team later enables automated
previews, use isolated preview secrets and bindings and preserve the preview
`noindex` behavior. [Cloudflare Previews](https://developers.cloudflare.com/workers/previews/compare-workflows/)

## Production release preparation

The top-level Wrangler target is `amara-lodging-workers`. Its default hostname
and version URLs are disabled. Prepare its pinned build, record the accepted
commit and configure runtime secrets through the operator's approved secret
store and Cloudflare's encrypted Workers bindings. Run the approved deployment
command `npm exec -- wrangler deploy` in the release window. Follow the
[separate domain runbook](CLOUDFLARE-WORKERS-CUTOVER.md) for all live routing.

| Runtime secret | Source and handling |
| --- | --- |
| `LODGIFY_API_KEY` | Lodgify credential from the operator's secret store. The existing adapter uses fixed read-only endpoints. |
| `AEMET_API_KEY` | AEMET OpenData credential from the operator's secret store. |
| `AMARA_EXPERIENCE_SESSION_SECRET` | At least 32 cryptographically random characters. Reuse an existing production value only when retaining sessions on the same origin is required and the operator approves. |

Use the Dashboard secret editors or `wrangler secret put` interactively against
the confirmed Worker environment. Local values belong in ignored `.dev.vars`.
Use stage-specific provider fixtures or approved sandbox credentials for
diagnostics. Use production bindings only on the confirmed production Worker.
The cookie is host-only and cannot move between pages.dev, workers.dev and the
apex. Replacing the secret invalidates existing cookies and guests must sign in
again. [Cloudflare Secrets](https://developers.cloudflare.com/workers/configuration/secrets/)

## Monitoring and version rollback

- Keep Calendar healthcheck and Calendar heartbeat on the proven Pages target
  during parallel operation. Probe an explicitly approved preview with credentials
  or the live apex after acceptance, then change the default in a release.
- Use Workers metrics for traffic, errors, latency and CPU. Existing Booking
  and Weather JSON diagnostics report allowlisted operation, provider step and
  status categories. Monitor 5xx increases, 503s, booking API degradation and
  unexpected 404s. The platform dashboard identifies the active version.
- Worker invocation logs and traces are disabled. Custom diagnostics carry
  only safe fields. Source map upload is off for the bundle containing prebuilt
  guide documents. Treat guest sessions, request details and all keys as confidential.
- For a Worker code or asset regression, use Cloudflare Deployments to restore
  the recorded previous stable version. Verify the affected paths and old HTML
  asset references after propagation. Use the separate domain rollback for a
  DNS or Lodgify routing incident.

[Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) ·
[Workers Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
