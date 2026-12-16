# AMARA delivery on Cloudflare Workers

Both branches use the [same Worker](../worker/index.mjs) and [asset rules](../wrangler.jsonc).
[ADR 001](adr/001-workers-static-assets.md) records the asset boundary.
[PR 162](https://github.com/RSB1305/amara/pull/162) records the initial production cutover.

| Git branch | GitHub environment | Worker | Website |
| --- | --- | --- | --- |
| `staging` | `staging` | `amara-lodging-migration-staging` | [Staging behind Cloudflare Access](https://amara-lodging-migration-staging.rob-boehmer.workers.dev/en) |
| `main` | `production` | `amara-lodging-workers` | [Production](https://amara-lodging.es/en) |

The migration name identifies the existing staging service with its Access policy.
Keep both production Custom Domains, the www redirect, DNS, email and the independent
Lodgify checkout unchanged. Control these in Cloudflare separately from application releases.

## Build and verification

Use Node from `.nvmrc` in a clean checkout.

```sh
npm ci
PUBLIC_SITE_URL=https://amara-lodging.es npm run check:ci
npm run preview
```

The canonical origin stays the same on staging. The checks cover dependency advisories,
types, contracts, Astro output, local workerd tests with synthetic provider data and
dry runs for both targets. The local `check:ci` command runs `ci:source` and
`ci:site` in order. GitHub Actions splits the browser suite across two isolated
runners so each can use port 4322. Both must pass the required `browser` check.
For daily authoring, `npm run dev` starts Astro with the internal tools.

A normal `npm run build` audits the Astro output in `dist/`, packages public files
in `dist-workers/public/` and embeds the private documents in `dist-workers/guest-documents.mjs`.
The build removes standalone guest documents from `dist/`. Only the public subdirectory
is a Static Assets upload. Keep the Worker bundle, local environment files and raw
build output out of artifacts, caches and logs.

## Release configuration

1. Keep the existing staging Access policy in force and disable version previews.
   Restrict the production GitHub environment to `main` and staging to `staging`.
   Protect both branches and require the build and browser jobs for pull requests.
2. Set `CLOUDFLARE_ACCOUNT_ID` as a variable or secret and `CLOUDFLARE_API_TOKEN`
   as a secret in each GitHub environment. The variable takes precedence.
   Use the intended account and scoped Workers Scripts edit permission.
   No DNS edit permission is needed. The deploy step alone receives the values.
3. Manage `LODGIFY_API_KEY`, `AEMET_API_KEY` and `AMARA_EXPERIENCE_SESSION_SECRET`
   directly on each Worker. Use separate staging credentials. Without provider
   keys, staging intentionally fails closed. Preserve the production session
   secret across releases. Local test values belong in ignored `.dev.vars` files.
4. Use the [Check workflow](../.github/workflows/check.yml) as the sole release trigger.
   Pull requests run both parts of `check:ci` and the browser suite without
   accessing a deployment environment. A push or manual run on a release branch
   first checks that both Cloudflare settings are present. This step only sees
   presence flags and cannot validate the token's permissions. If a setting is
   missing, correct it and run Check on the current branch tip.
5. On a release, `ci:source` and the browser suite run in parallel. Once both
   pass, the deploy job runs `ci:site` to build once, test that Worker and run
   both Wrangler dry runs. It checks the branch tip and target bindings, then
   publishes the same files with `--keep-vars`. Keep the build on this runner.
   Do not configure a second Workers Builds trigger.

## Acceptance and rollback

- Record the Git SHA and previous and new Worker version IDs. Check the Cloudflare
  deployment history for the selected environment. The staging check requires
  an anonymous redirect to Access both before and after deployment.
- After signing into staging, verify `/en`, a second locale, a 404, the access
  form and the finder. Check for `noindex` on staging and a production canonical.
- Production automation checks the homepage security policy and the private
  guide redirect. Also verify the selected dates in the finder, the handoff to
  the checkout without booking, a forecast and an authenticated guest session.
- If a release fails after upload, roll back to the last verified version of
  **the same Worker** in Cloudflare Deployments. Recheck the affected path.
  Keep DNS and the other environment unchanged. Revert the faulty source
  change before the next release.
- After confirming the Worker versions and routes, disable production and
  preview builds for both historical Pages projects, `amara-staging` and
  `amara-lodging-live`. Preserve the last known deployments until separately
  retired. The Astro build refuses `CF_PAGES=1` so old webhooks cannot publish
  a partial static site. This guard cannot disable a dashboard integration.
