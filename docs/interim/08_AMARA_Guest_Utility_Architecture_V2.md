---
document_id: AMARA-INT-UTILITY-008
title: AMARA Guest Utility Architecture V2.11
version: 2.13.1
status: ACTIVE
authority_class: FEATURE CONTRACT / INTERIM
source_type: INTERIM SNAPSHOT FROM APPROVED PDF + APPROVED REPOSITORY AMENDMENT
source_attachment: "08_AMARA_Guest_Utility_Architecture_V2(1).pdf"
source_sha256: 873664ad2c175cb8a5fcb2b219c5b89ff605a8986445862cf59b10a7480db032
snapshot_created: 2026-08-14T09:08:00+02:00
migration_state: PENDING PACKAGE 2/3 NORMALIZATION
last_modified: 2026-12-16T08:57:00+01:00
---

# AMARA Guest Utility Architecture V2 — Interim Markdown Snapshot

> **INTERIM SNAPSHOT.** This file preserves the wording of the currently approved source document while AMARA migrates active documentation into the repository. Formatting was normalized for Markdown; no substantive rule change is intended by this conversion. Where the System Constitution, Governance or Decision Register explicitly records an intentional supersession, the higher owner governs.



---

AMARA Guest Utility Architecture V2
Status                                                   REFERENCE - subordinate to AMARA V4 governing
                                                         standards
Version                                                  2.0
Effective date                                           2026-08-10
Platform                                                 Astro


1. Purpose
AMARA serves two different user contexts that may discuss the same destination topic:
- public destination/authority content for prospective guests and search discovery;
- private or noindex guest utility content for people already staying with AMARA.
These contexts must remain separate in intent, copy, shell, and navigation behavior.

2. Public versus guest utility
Public Authority / Explore
Public pages answer search and stay-decision questions.
They may explain:
- why an option matters;
- how alternatives differ;
- context and trade-offs;
- practical implications for an overnight stay;
- broader destination understanding.
They are part of the A/B/C/D public architecture defined by AMARA Core.

Guest Utility
Guest Utility answers: What do I need right now during my stay?
It prioritizes:
- fast orientation;
- short practical instructions;
- distance/time/access notes;
- concrete recommendations;
- direct map/contact actions;
- low cognitive load.
Guest Utility is not Type D Conversion. It is a separate internal/noindex utility layer.

3. Same topic, different job
A public restaurants page and a guest restaurants page may cover the same places, but they must not
duplicate the same editorial copy.
Public content explains and differentiates.
Guest Utility directs and helps execute.
The same rule applies to beaches, nightlife, parking, arrival, activities, and other repeatable topics.


4. Guest Guide shell
The Guest Guide intentionally uses its own lightweight Astro layout.
It does not use the full public marketing navigation/footer shell.
The shell should remain:
- noindex;
- mobile-first;
- practical;
- fast;
- visually warm rather than enterprise-like;
- independent of public SEO/conversion chrome.
Do not force the Guest Guide into BaseLayout merely for architectural uniformity.

5. Linking between public and guest contexts
Public and guest contexts may link to one another only when the transition is useful and clear.
Rules:
- public pages remain fully usable from Google/direct entry;
- guest pages do not become a required hidden dependency for public navigation;
- guest links to public pages may provide deeper context;
- public fallback destinations must remain stable when no guest navigation context exists.

6. Smart return / back behavior
The old Lodgify-era model of injecting a global "Custom Code" script or depending on footer markup is
retired.
In Astro, return behavior must live inside the appropriate Guest Guide component/layout contract.
The current approved principles are:
- session-scoped navigation state is acceptable for Guest Guide history;
- state must be same-tab and non-tracking;
- failure of session storage must degrade to a safe fallback;
- no external/open redirect may be created;
- normal links must continue to work without the enhancement where practical.
Do not create a second site-wide Smart Back framework for public pages without explicit approval.

7. Maps and external actions
Guest utility may use external map/contact actions when they are directly useful to an in-stay guest.
Open external targets safely and preserve a functional fallback without client JavaScript where possible.

8. Localization
Guest Utility supports the same five languages where content exists.
Localization should favor immediate clarity over SEO phrasing.
Keep instructions short, native, and operational. Do not copy public long-form content into Guest Guide
translations.

9. Performance
Guest Guide is a utility environment and should stay lightweight.


Avoid:
- unnecessary public-site modules;
- heavy client frameworks;
- large decorative media;
- marketing-only tracking or conversion widgets;
- duplicated public navigation systems.

10. Governance boundary
This document is a feature architecture reference, not a governing constitution.
If it conflicts with AMARA Core, Astro Technical, Runtime/SEO, URL/Route, Governance, or Performance
standards, those governing documents prevail.
AMARA Guest Utility Architecture V2 defines the current public/guest separation model.

## Approved repository amendment — public versus booked-guest depth

This amendment implements `DR-GUEST-001` without changing the Guest Guide shell, indexing or booking-boundary contracts above.

11. Public usefulness and booked-guest value

Public destination content must remain useful from search or direct entry and must answer its dominant pre-booking or trip-planning question. It is not a teaser that withholds the answer solely to force a booking. Essential safety information, material booking limitations and universal emergency orientation must not depend on Guest Guide access.

The Digital Guest Guide is the deeper operational layer for guests preparing for or already taking an AMARA stay. It may contain:

- property-specific routes, map points, access details and arrival steps;
- current contacts, opening checks and official live-service links;
- concrete host recommendations and dated first-party observations;
- property, community, waste and other stay-specific instructions;
- low-friction actions needed during the actual stay.

Public pages should normally give the durable context, meaningful alternatives and planning implications. They may then explain once, after the useful public core, that more detailed and accommodation-specific guidance is supplied to booked guests in the Digital Guest Guide. Do not repeat this message after every section or use Guest Utility as a hidden dependency for public comprehension.

The transition block must be native in EN, DE, ES, NL and SV, use the collective host perspective and plural guest address, and point to the approved booking or availability path rather than exposing private Guest Guide routes. Its booking CTA follows the active centralized booking contract; the preferred intent is availability or accommodation selection rather than a claim that safety-critical information is available only after payment.

12. Protected delivery boundary

Guest Welcome and its detailed Guest Guide pages are delivered only inside the booking-backed AMARA Experience session, remain `noindex` and stay outside public sitemaps. The former anonymous routes redirect to the localized access page and no longer render Guest Guide content.

Protected delivery does not turn the guide into a credential store. Guest Guide content may include Wi-Fi network names, apartment and parking-space numbers, general arrival guidance, house and device instructions, emergency/contact guidance and other non-sensitive operational information. It must not include:

- Wi-Fi passwords or router-administration credentials;
- doorbell numbers;
- real door, building-access, lockbox, key-box or alarm codes;
- exact physical-key locations or locations of other means that directly enable building access;
- personal booking or guest data.

The protected accommodation hub may show only the authenticated booking holder's first name as a
personal greeting. The name is supplied at request time from the encrypted AMARA Experience
session, is never authored into static output or a URL, and falls back to the natural localized
equivalent of `Dear Guest`. No other personal or reservation field may be exposed by this
presentation exception.

When a guest needs current access information that is not authored in the guide, the page directs them to AMARA support or the communication channel connected to their booking.

## Approved repository amendment — AMARA Experience foundation

13. Product and transition boundary

AMARA Experience is the single booked-guest umbrella product and the name of its shared access. Guest Guide describes the private utility function and content basis inside that product; it is not a second product, separate login or parallel route family. The public, indexable AMARA Experience landing page is a normal five-locale AMARA surface and remains globally reachable inside the About us navigation group, immediately after Staying with us. The landing retains its dedicated access section and the canonical public header adds a compact access icon immediately before the language control; both open the separate access page in the current language. Booked guests also receive that localized access-page link directly. The access page explains that the private Guest Guide contains accommodation information, local essentials and personal recommendations, then performs the single AMARA Experience access task. It carries no public navigation, marketing footer, analytics, sitemap inclusion or indexing. Existing public destination and restaurant content keeps its public editorial job unchanged.

The existing Guest Welcome and Guest Guide content is the canonical content basis of AMARA Experience. It is reused under the protected route family rather than copied into a parallel guide. Legacy anonymous routes redirect to the localized access page.

14. Booking-backed access

AMARA Experience accepts exactly two guest-supplied access values: the booking holder's first name and arrival date. The server normalizes name case, accents and whitespace and compares both values with confirmed current and upcoming Lodgify reservations through the central Booking Gateway adapter. Free typo or similarity matching is prohibited. No departure date, surname, access code or password is requested. Access requires exactly one eligible match; zero matches and ambiguous matches both fail closed with the same neutral public response. The matched reservation supplies the authoritative departure date used for session expiry.

The confirmed Lodgify property mapping identifies the booked AMARA stay. A successful login returns only the localized protected hub route for that stay. The authenticated hub may subsequently receive only the booking holder's first name through a same-origin, private, `no-store` profile response for its personal greeting. No reservation record, dates, provider identifiers, contact details or other guest data are returned to the browser; an unavailable or unusable name renders as the natural localized equivalent of `Dear Guest`.

Access begins when the reservation is confirmed and ends at 23:59:59 on the departure day in `Europe/Madrid`. A cancellation or other loss of confirmed status blocks a new login and ends an existing session at its next periodic verification, no later than one hour after the previous check.

15. Session and delivery contract

The Worker verifies the guest session before serving any private guide document from the server bundle. The session is an AES-GCM-encrypted, `HttpOnly`, `Secure`, `SameSite=Lax`, host-only cookie; it contains no readable personal or booking data, is never placed in a URL or HTML and expires no later than the access window. Protected responses are private, `no-store` and `noindex, nofollow, noarchive`. The root guide route resolves an authenticated guest to the hub belonging to the booked stay. Language switches stay inside the protected route family, and logout clears the cookie before returning to the localized access page.

The binding `AMARA_EXPERIENCE_SESSION_SECRET` is mandatory and must contain at least 32 random characters. Missing or shorter configuration closes both login and guide access; no fallback key, default value or fail-open path is permitted. Login attempts are bounded at the application edge without persisting the supplied booking values.

16. Canonical guide structure

Each accommodation hub presents three direct entries in this order:

1. the guest's stay, containing accommodation, arrival, house information and check-out;
2. location essentials, containing practical local orientation such as mobility, supermarkets, pharmacies and parking where relevant;
3. personal recommendations (`Our personal recommendations` and native equivalents), containing the curated destination layer: hidden treasures, insider tips, authentic local food and experiences away from the busiest routes.

Protected hub titles use `Your AMARA stay` and the natural native equivalent. `AMARA Experience` remains the umbrella and access name and is not repeated as a child navigation label. The established Guest Welcome entries, detail pages, location grouping and accommodation-specific structure remain the single authoring basis. Location essentials are linked directly from the hub to the existing destination-specific page and are not duplicated inside the accommodation detail. Personal recommendations carry the former recommendations area and may add deeper verified content without introducing a second guide taxonomy. Empty speculative categories are not rendered. The existing content prohibition for credentials, access secrets, payment details and personal booking data remains in force.

## Approved repository amendment — Guest Guide naming and localized routes

Since 2026-09-05 (DR-GUEST-004) the booked-guest area is named **AMARA Guest Guide** in every locale
(de AMARA Gästeguide, es Guía para huéspedes de AMARA, nl AMARA Gastengids, sv AMARA Gästguide). The name
carries the public landing page, the separate access page, the header access icon, the session brand of
the protected shell and the Guest Welcome hub titles. **AMARA Experience** is the name of the third hub
entry, the personal recommendations, and remains the promise inside the direct-booking benefit. The
amendment "AMARA Experience foundation" below keeps its access, session and protection semantics; only its
naming sentence is superseded.

The guest area has one localized path system mirroring the public site, owned by
`guest-experience/guide-routes.mjs`: a root per language (`guia-huesped` es, `guest-guide` en, `gaesteguide` de,
`gastengids` nl, `gastguide` sv), below it the localized access segment, the stay identity for its Guest Welcome
hub (`/de/gaesteguide/zaid`), the stay with the localized home segment (`/de/gaesteguide/zaid/unterkunft`) and the
destination with the localized topic (`/de/gaesteguide/frigiliana/straende`; the personal recommendations are
`experience` in every language). Entry slugs stay the internal content ids. The same module feeds the Astro pages
(`src/pages/guia-huesped/[...guidePath].astro` and one root directory per language under `src/pages/[lang]/`), the
Worker dispatcher and its routing tests (guide roots included, access forms excluded), the private language switcher (`buildPrivateLocalizedPath` re-localizes every segment), the route
policy and the structured-data audit. The guide middleware passes the landing and access pages through by itself. The public landing route keeps
its manifest key `amara-experience` with localized paths. Internal identifiers, the session cookie and the
secret names are unchanged. Every previous public path answers with a 301 in `public/_redirects`: the landing
pages inside the marked Astro section, the access and guide roots and the guide splats as Cloudflare rules,
because guests hold these links in their booking e-mails. Booking-platform message templates outside the
repository must be updated by the operator.

## Approved repository amendment — honest promise, destination-first recommendations and fact projection

Since 2026-09-05 (DR-GUEST-005) the personal-recommendations entry promises only what the guide delivers.
The hub card subtitle lists the covered topics per destination, and the landing page, the access page and the
recommendation pages speak of personal recommendations, local favourites and lesser-known places. The phrase
"hidden treasures, insider tips, authentic local food and experiences away from the busiest routes" in the
2.5.0 amendment above is superseded; the three-entry hub structure is unchanged.

Every stay hub opens the recommendations page of its own destination first. The Frigiliana stays open
`frigiliana-guest-recommendations` (Frigiliana listed before Nerja); AMARA Playa opens
`nerja-guest-recommendations` (`/de/gaesteguide/nerja/experience`, mapped in `guide-routes.mjs` as destination
`nerja`, topic `experience`) with the Nerja forecast and Nerja topics first, and the Nerja sub-pages use it as
their return target. The entry count stays at 36 because the "coming soon" placeholder
`frigiliana-guest-flamenco-bachata` was removed; its legacy paths redirect to the recommendations page.
Placeholder pages are not published in the guide.

Guide cards direct and help execute (Section 2). A card therefore never tells the guest to search Google
Maps, Google or Komoot for a term. It names the place or provider with its map link, links the official route
page, or, where AMARA has no verified provider yet, says that the host will name one on request. Tarifa
venue lists are rendered as one card per venue through `tarifaVenueCards`, whose trailing map link the
accordion lifts into the row pin.

Verified facts from `knowledge/` may be projected into an existing card together with their observation
date and check note (seasonal beach access and shuttles, official route length and duration, published
opening hours and closing days, a dated car-park tariff, shop addresses). This projection does not change the
content owner defined in the AMARA Experience Knowledge Product contract; adding a new venue or provider
remains an approval under DR-EXPERIENCE-004.

By operator decision of 2026-09-05 the Wi-Fi network name and password of each stay are authored guest
content, because the guide is delivered only behind the booking check. The secret prohibition of the 2.2.0
amendment continues to cover doorbell, door, lockbox and alarm codes, and the contract test
`guestGuideSecurity.test.ts` enforces exactly that boundary.

## Approved repository amendment — one place, two projections

Since 2026-09-06 (DR-GUEST-006) a place recommended on the public website and in the Guest Guide is written
once: `src/content/places/<destination>-<topic>.ts` holds, per record id, the public projection (explains and
differentiates) and the guide projection (directs and helps execute) side by side. The guide adds what the
public page does not have: the reservation line, the on-the-day note, plan B, the dated host note, and from the
record the distance from the stay, phone, WhatsApp and reservation link. Public pages build their cards through
`src/lib/placeProjection.ts` and hold record ids per section; editorial public pages (Tarifa) declare the
record a card or section presents. A place whose record is `amara-experience` never appears publicly, a
`public` record never in the guide, and a `split` place appears on both surfaces with different words. The
transition block of item 11 states from the records what booked guests receive; it is the only public place
where the guide is promised. Feature Contract 11 Section 23 is the owner of the model.

## Revision history

| Version | Timestamp | Change |
|---|---|---|
| 2.0 | 2026-08-10 | Approved source architecture preserved as the interim Markdown snapshot. |
| 2.1.0 | 2026-08-22T07:48:36+02:00 | Added the public-usefulness, booked-guest operational-depth and contextual transition-block boundary. |
| 2.2.0 | 2026-08-28T18:00:00Z | Defined anonymous-link delivery and prohibited credentials, access secrets and personal booking data in public Guest Guide output. |
| 2.3.0 | 2026-08-31T20:30:00+02:00 | Activated the booking-backed AMARA Experience foundation while retaining anonymous Guest Guides as a separate transitional legacy surface. |
| 2.4.0 | 2026-09-01T09:05:35+02:00 | Moved the public AMARA Experience entry from a standalone primary-navigation position into About us, immediately after Staying with us, to reduce header density while preserving global reach. |
| 2.5.0 | 2026-09-01T13:30:00+02:00 | Consolidated Guest Welcome into the protected AMARA Experience product, added the separate guest access page and property-aware hub handoff, retired anonymous guide delivery and established the two-world stay/Experience structure. |
| 2.6.0 | 2026-09-01T14:06:06+02:00 | Restored destination-specific Essentials as the middle direct hub entry between the accommodation and AMARA Experience, using the existing location pages as the single content source. |
| 2.7.0 | 2026-09-01T14:14:49+02:00 | Retained the dedicated landing-page access section and added a localized AMARA Experience access icon immediately before the public-header language control. |
| 2.8.0 | 2026-09-01T17:02:23+02:00 | Clarified AMARA Experience as the single booked-guest umbrella and access, retained Guest Guide as its descriptive utility function and renamed the third hub entry to personal recommendations. |
| 2.9.0 | 2026-09-01T17:48:21+02:00 | Reduced guest-supplied access to booking-holder first name plus arrival date while retaining exact unique-match, fail-closed and server-owned departure-expiry semantics. |
| 2.10.0 | 2026-09-01T18:00:51+02:00 | Added the booking holder's first name as the sole protected presentation field on every accommodation hub, with a native five-locale `Dear Guest` fallback. |
| 2.11.0 | 2026-09-05T12:30:00+02:00 | Renamed the booked-guest umbrella to AMARA Guest Guide in five locales, made AMARA Experience the name of the personal-recommendations entry, replaced the guest-area paths with one localized system (`/de/gaesteguide/zaid`, `…/zaid/unterkunft`, `…/frigiliana/straende`) owned by `guest-experience/guide-routes.mjs` across pages, Functions, `_routes.json`, language switcher, route policy and audit, and redirected every previous path. |
| 2.12.0 | 2026-09-05T20:30:00+02:00 | Bound the personal-recommendations promise to the delivered topics, superseded the hidden-treasures wording, added the Nerja-first recommendations page and its return targets, removed the flamenco placeholder, prohibited "search Google/Komoot" instructions in cards, introduced per-venue Tarifa cards, allowed dated knowledge-fact projection into existing cards and recorded the Wi-Fi password exception to the secret boundary. |
| 2.13.0 | 2026-09-06T15:30:00+02:00 | Recorded the place-copy model (one place, two projections) and the record-declared public surface for editorial pages as the implementation of the public-versus-guide boundary. |
| 2.13.1 | 2026-12-16T08:57:00+01:00 | Keep private guest HTML in the Worker bundle and verify the session before delivery. |
