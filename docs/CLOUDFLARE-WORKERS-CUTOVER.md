# Cloudflare Workers production domain cutover

**Status · No-Go until the gates below are evidenced and the operator explicitly
authorizes the domain change.** The active production website is Lodgify at
`amara-lodging.es`. Cloudflare Pages is the existing Astro staging fallback.

## Go / No-Go

- [ ] The accepted commit has green build, audit, contract, browser and Workers
      runtime checks. Its isolated deploy passes the [migration test matrix](CLOUDFLARE-WORKERS-MIGRATION.md).
- [ ] In a supported browser, the Lodgify host `amara.lodgify.com` works independently
      of the apex, including the booking entry routes for all five locales.
      Confirm the actual primary-domain behavior with the operator and Lodgify.
      The read-only journey reaches `checkout.lodgify.com` before any
      reservation or payment action.
- [ ] Booking availability, rates, quote and a provider-owned checkout redirect
      are verified with approved inputs. Authenticated guest delivery,
      revalidation, logout and no-store behavior are verified with an approved
      test booking and separate credentials.
- [ ] Production Worker identity, bindings, secret compatibility, CI evidence,
      live-host consent and preview indexing are verified. The operator has
      checked the Booking Gateway rate-limit/WAF policy in the zone and
      confirmed provider quotas and alerts.
- [ ] Compare mobile and desktop cold/warm runs for comparable Pages and
      Workers builds. Verify Core Web Vitals with field data when available.
- [ ] Export current authoritative DNS, note the apex and www records and
      Lodgify host validation records, record Lodgify's current primary domain,
      and retain the prior Worker and Pages deployment IDs. Confirm MX,
      SPF, DKIM, DMARC, Search Console verification and current HTTPS.
- [ ] Confirm the Cloudflare zone is active, the approved Worker is ready to
      receive the apex, and there is a certificate and rollback plan for both
      apex and www. Verify any CNAME conflict before the cutover.
- [ ] The release controller accepts the cutover window and the tested
      fallback procedure. The operator explicitly approves the live changes.

## Authorized cutover window

1. Save the verified prior Lodgify/DNS state and check the Pages deployment URL.
   Keep the existing Pages project and original Lodgify setup available.
2. Coordinate the Lodgify primary-host step in the same window. If required
   by the verified Lodgify behavior, switch Lodgify's primary host to
   `amara.lodgify.com` and immediately validate the read-only booking journey.
   Any redirect back to the apex from the booking host stops the cutover.
3. Attach `amara-lodging.es` as a Cloudflare Workers Custom Domain for the
   accepted production Worker. Configure the approved www-to-apex redirect
   with path and query preserved. Cloudflare creates the Custom Domain DNS
   record and manages its certificate. Apply only the approved website
   routing change set.
4. Verify HTTPS and certificate coverage on both hosts. Smoke-test the home
   pages, all five locales, the six rentals, guest entry and authenticated
   guide, booking APIs and checkout, sitemap, robots, canonical/hreflang,
   legacy redirects, 404, consent/GA4, mail and Search Console. Verify that
   private pages and previews carry the expected indexing and cache headers.
5. Observe booking and guest errors, Worker CPU, 404s, asset availability and
   analytics. Keep the prior Pages and Lodgify recovery paths available through
   the stable observation period and confirm any later cleanup independently.

## Rollback triggers and actions

Trigger rollback on an unreachable checkout, redirect loop, guest authorization
failure, widespread 5xx/asset 404, invalid certificate, bad indexing headers
or mail/DNS regression.

- For a Worker code or asset issue with healthy DNS and booking host, promote
  the last known good Worker version and repeat the edge smoke tests.
- For apex/DNS or Lodgify-host failures, remove the new Worker domain mapping
  and restore the saved website DNS records and Lodgify primary-domain mapping.
  Verify TLS and the complete read-only guest journey from multiple resolvers.
  Use the saved live export as the operational source for exact records and TTLs.
- If the Astro Worker is unavailable before or independently of a domain
  migration, Pages remains the Astro rollback surface. Attaching the apex to
  Pages as a contingency also requires the approved production routing and
  independent Lodgify checkout checks.

[Current DNS inventory](../AMARA-DNS-INVENTORY.md) ·
[Booking architecture](../AMARA-BOOKING-ARCHITECTURE.md) ·
[Cloudflare Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) ·
[Cloudflare Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
