# ADR 001 — Astro static output on Cloudflare Workers

**Accepted 2026-12-16 for staging and production.**

## Context

AMARA has one Astro static build and a small set of edge handlers. Five booking
operations and two guest API handlers reside outside Astro, along with six
weather handlers. [PR #162](https://github.com/RSB1305/amara/pull/162) records the
10 December production domain change. The repository still had a separate
Pages release path. Both environments now share the same Worker entry point.

## Decision

Use the Astro static build, a native module Worker and Workers Static Assets.
The existing build and audits produce `dist/`. The Workers preparation step
copies public files into `dist-workers/public/` and embeds the rendered
Guest Guide HTML in a server module outside the asset root. Only successful
verification of the existing encrypted guest session can release a document.
The public localized access pages and redirects continue through Static Assets.

Keep the five Booking Gateway contracts and both guest API contracts. The
Worker calls their existing Web API handlers with the request and encrypted
bindings. Weather cache writes receive the real `ctx.waitUntil()`. Weather
cache reads fall back to the existing upstream operation if the cache cannot
read a key. The compatibility date is pinned to the `workerd` release bundled
with Wrangler 4.172.1. The runtime uses Fetch, Web Crypto and Web Streams.

Wrangler handles public HTML canonicalization, custom 404s and matching assets.
Selective Worker-first patterns admit the API families and the protected guide
routes. A match for a private filename is insufficient to obtain a document
because the asset upload excludes it. The Worker serves the same static HTML
bytes after authentication, with a private, no-store response. GitHub Actions
retains the existing checks and runs a real `workerd` integration suite after
the build. The branch determines which of the two Workers can receive the release.

## Alternatives

| Option | Reuse and compatibility | Security and operating trade-off |
| --- | --- | --- |
| A · Native Worker + Astro static output | Small explicit dispatcher, existing handlers and unchanged public render pipeline. | Static requests go directly to the CDN when eligible. Protected HTML adds measured bytes to the server bundle, and compilation checks the allowlist. |
| B · Compile Pages Functions using Wrangler | Preserves file routing at first and reduces handler adaptation. Requires a separate generated Worker and original compatibility settings. | Carries the Pages router into the new platform. Private output still needs physical separation and can gain dependencies on Pages-specific context behavior. |
| C · Astro Cloudflare adapter and targeted on-demand routes | Viable for future Astro server features. Rehouses the existing framework-independent APIs under Astro's runtime integration and changes build output. | Adds a framework/runtime build integration for routes that already run on the Workers Web APIs. |

Rollback selects a previously verified version of the same Worker.
A future provider still plugs into Booking Gateway. Future personalization or
Astro on-demand features can be evaluated against their own requirements.

## References

[Cloudflare migration guide](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/) ·
[Worker-first routing](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/) ·
[Assets binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/assets/) ·
[Astro Cloudflare adapter](https://docs.astro.build/en/guides/integrations-guide/cloudflare/) ·
[Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/)
