# Cloudflare Workers production domain cutover

**Status · No-Go until the gates below are evidenced and the operator explicitly
authorizes the domain change.** On 10 December 2026, `amara-lodging.es` and
`www.amara-lodging.es` are active on Cloudflare Pages project
`amara-lodging-live`, deployment `0db9f40b-a76f-4e39-84fe-1c2ae80a6e20`
from `9da1efff6edfb514139c334e406dc95c648130c2`. This is the first fallback
for a failed Workers cutover. The Workers candidate includes the live location
and weather content from [PR #163](https://github.com/RSB1305/amara/pull/163).
The operator confirmed `amara.lodgify.com` as Lodgify's primary domain.

## Go / No-Go

- [ ] The accepted commit has green build, audit, contract, browser and Workers
      runtime checks. Its isolated deploy passes the [migration test matrix](CLOUDFLARE-WORKERS-MIGRATION.md).
- [ ] In a supported browser, `amara.lodgify.com` works independently of the
      apex. Verify the supported legacy Lodgify links and the Dutch and Swedish
      legacy redirects to the respective AMARA availability search. The regular
      booking journey reaches `checkout.lodgify.com` in all five locales before
      any reservation or payment action.
- [ ] Booking availability, rates, quote and a provider-owned checkout redirect
      are verified with approved inputs. Authenticated guest delivery,
      revalidation, logout and no-store behavior are verified with an approved
      test booking and separate credentials.
- [ ] Production Worker identity, bindings, secret compatibility, CI evidence,
      live-host consent and preview indexing are verified. The operator has
      checked the Booking Gateway rate-limit/WAF policy in the zone and
      confirmed provider quotas and alerts.
- [ ] A current AEMET credential returns a fresh Frigiliana forecast in
      protected staging. The production Worker has the approved AEMET binding.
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

1. Save the verified Pages domain bindings, TLS status and current DNS state.
   Check the live Pages deployment URL and confirm it is available for rollback.
2. Verify that Lodgify still uses `amara.lodgify.com` as its primary host and
   complete the read-only booking journey. Any redirect back to the apex from
   the booking host stops the cutover.
3. Attach `amara-lodging.es` as a Cloudflare Workers Custom Domain for the
   accepted production Worker. Configure the approved www-to-apex redirect
   with path and query preserved. Cloudflare creates the Custom Domain DNS
   record and manages its certificate. Apply only the approved website
   routing change set.
4. Verify HTTPS and certificate coverage on both hosts. Smoke-test the home
   pages, all five locales, the six rentals, guest entry and authenticated
   guide, booking APIs and checkout, Frigiliana weather, sitemap, robots, canonical/hreflang,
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
  and restore both domain bindings to `amara-lodging-live` and the saved website
  DNS records. Use the live export for exact records and TTLs. Verify TLS,
  the `www` redirect, guest and booking journeys and the existing Lodgify
  primary domain. Restore a Lodgify setting only if it actually changed
  during the approved release.

[Current DNS inventory](../AMARA-DNS-INVENTORY.md) ·
[Booking architecture](../AMARA-BOOKING-ARCHITECTURE.md) ·
[Cloudflare Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) ·
[Cloudflare Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
