---
document_id: AMARA-SYS-001
title: AMARA System Constitution
version: 5.2.1
status: ACTIVE
authority_class: PRINCIPLE / SYSTEM CONSTITUTION
effective_from: 2026-08-14
last_modified: 2026-12-16T08:57:00+01:00
canonical_path: /docs/standards/01_AMARA_System_Constitution_V5.md
supersedes:
  - AMARA System V4.2 - Master Architecture
  - AMARA Core V4 - Strategic Constitution
activation_state: ACTIVE
decision_refs:
  - DR-BRAND-001
  - DR-DOC-001
  - DR-DOC-003
  - DR-PLATFORM-001
  - DR-BOOK-001
  - DR-SURFACE-001
  - DR-BOOT-001
---

# AMARA System Constitution V5

## 1. Purpose and system identity

AMARA is a hospitality brand built around **AMARA — Romantic Hideaways**: **special places for shared time as a couple.** Across Frigiliana, Nerja and Tarifa, it creates distinctive retreats in Andalusia for guests who consciously want to spend meaningful time together.

AMARA's structured destination platform, Location Authority, Experience, Trust, Stays and Direct Booking systems help guests understand the place and the stay, build confidence and choose a suitable hideaway. These systems serve and substantiate the brand; they do not replace it.

Romantic Hideaways is proved through real, property-specific qualities rather than interchangeable romance or luxury adjectives. Depending on the individual stay, relevant proof may include privacy, atmosphere, private outdoor spaces, terraces, hammocks, comfortable high-quality beds, historic old-town settings, proximity to the sea, sea views, sunset views, personal contact and personal hosting. **Not every hideaway has every attribute**, and no portfolio-level positioning permits an unsupported property-level claim.

Guest capacity above two does not exclude a stay from the Romantic Hideaways positioning when that stay is also a credible, high-quality setting for shared time as a couple. AMARA Family & Surf in Tarifa is part of the same AMARA — Romantic Hideaways brand and must not be separated into a competing brand category.

Its durable objectives are to:

- build a coherent Romantic Hideaways hospitality brand;
- build long-term destination authority;
- reduce uncertainty in the stay decision;
- connect destination understanding with suitable AMARA stays;
- establish trust before conversion pressure;
- support direct booking without turning informational pages into sales pages;
- scale across destinations and five languages without losing structural clarity;
- remain understandable and maintainable at 500+ page scale.

In the long term, AMARA should be recognizable first as a coherent Romantic Hideaways hospitality brand, supported by a structured destination knowledge system, a consistent set of real lodging entities, a trustworthy direct-booking environment and a platform that explains stay decisions.

AMARA is not a generic travel blog, an OTA clone, a collection of unrelated SEO landing pages, or a second parallel platform.

The durable operating principles are:

- one system only;
- user decision clarity over content volume;
- architecture over one-off convenience;
- evidence over unsupported claims;
- system integrity over micro-optimization;
- measurement over theoretical optimization;
- scalability over local shortcuts.

## 2. Astro-only website runtime and external-service boundary

AMARA's **website runtime is Astro-native and Astro-only**.

Astro owns the active marketing-site document structure, page architecture, components, content integration, routing, metadata integration, design system and client-side website behavior. Cloudflare Workers Static Assets is the delivery target for staging and production.

This principle does **not** mean that every external operational service has disappeared. Explicitly governed services may remain active behind narrow boundaries such as booking, availability, checkout, payments, email or other operational functions. Those services are not a second website runtime and must not define AMARA page architecture, content, SEO, design, routing or authoring.

The current booking/availability/checkout boundary remains an active operational contract until a separately aligned architecture decision changes it. Its current implementation owner is recorded in the AMARA Register and repository feature contract.

A shorthand statement such as "AMARA is Astro-only" must therefore be interpreted as a website-runtime statement unless the operator explicitly approves a change to an external operational contract.

## 3. Authority model

The active AMARA documentation is defined by the AMARA Register, not by a fixed document count embedded in prose.

A binding rule has exactly one normative owner. Other documents may reference the rule and explain consequences, but they do not independently restate or extend it.

Authority order:

1. this System Constitution;
2. the governing contract that owns the affected system area;
3. AMARA Governance, Execution & Documentation Lifecycle;
4. an active Decision Register entry where the owner intentionally delegates a mutable choice;
5. subordinate feature contracts;
6. non-governing working strategies and playbooks;
7. generated inventories as descriptions of current reality, not policy.

Material repository/document divergence is resolved through the Reality Reconciliation process in Governance.

## 4. Rule classes

AMARA separates statement types so that temporary choices cannot silently become permanent law.

- **PRINCIPLE** — durable system intention independent of current implementation.
- **CONTRACT** — protected current ownership or implementation boundary.
- **DECISION** — mutable, time-bound or evidence-bound choice among valid alternatives.
- **FEATURE CONTRACT** — binding contract inside one bounded feature area.
- **WORKING STRATEGY** — directional recommendation that may change with evidence.
- **RUNBOOK** — operational sequence for a specific event or environment.
- **INVENTORY** — generated or audited description of current reality.
- **ARCHIVE** — historical evidence with no current operational authority.

## 5. Responsibility layers

AMARA separates responsibility into six conceptual layers.

### 5.1 Strategy
Defines why a public page exists, its dominant job, audience, parent/child role and desired guest decision.

### 5.2 Evidence and data
Defines what AMARA is allowed to claim: verified property facts, location facts, reviews, measurements, approved external evidence and approved operational data.

### 5.3 Authoring
Owns localized meaning, section composition, approved link intent, content objects and page-specific SEO authoring inputs.

### 5.4 Presentation
Layouts own document structure. Shared components own reusable UI. Styling follows the active Astro & Design contract without parallel systems.

### 5.5 Runtime
Central runtime owners resolve metadata, structured data, language clustering, route/link behavior and other shared technical contracts.

### 5.6 Delivery
Astro produces static output by default. Cloudflare Workers Static Assets is the current delivery layer. Delivery providers do not define AMARA strategy or authoring architecture.

## 6. Strategic public page jobs

A/B/C/D remains the strategic model for applicable public content pages. It is not a universal technical label for every surface.

### Type A — Location Authority
Primary question: **Can I realistically stay here for several days, and how does this place work as a base?**

Typical responsibilities include destination structure, access/movement/parking where relevant, walkability, micro-location consequences, climate/seasonal consequences, stay-model comparisons and evidence-based first-party location intelligence.

Type A may connect to a suitable AMARA stay after the location question is answered, but must not become a sales-first property page.

### Type B — Explore
Primary question: **What is worth experiencing here, and how does the stay feel?**

Typical responsibilities include beaches, food, activities, culture, nature, atmosphere and experiential contrasts. Type B must not become an arrival/parking/accommodation logistics manual.

### Type C — Trust / Brand
Primary question: **Can I trust AMARA and understand how it operates?**

Typical responsibilities include reviews, verifiable proof, host accountability, direct-booking confidence, comfort/service standards, philosophy and trust-focused FAQs.

### Type D — Conversion
Primary question: **Is this the right stay or action for me now?**

Typical responsibilities include specific accommodation selection, availability/booking pathways, product differentiation, conversion-relevant objections and explicitly approved conversion offers.

## 7. Surface types outside A/B/C/D

Entry/home, guest utility, legal/privacy, internal/system tools and other non-marketing operational surfaces should not be forced into A/B/C/D merely to satisfy a technical field.

The long-term runtime model should distinguish strategic page job from technical surface type. Repository reconciliation remains a separate implementation workstream.

## 8. Dominant Page Job Rule

Every applicable public content page has one dominant job. Title, H1, the majority of content and the primary outcome must support it.

Secondary proof, caveats, trust evidence, contextual AMARA application, commercial bridges and next-step links are allowed when subordinate and useful. They must not displace another page's primary ownership.

This replaces the former absolute interpretation of intent purity.

## 9. Place-first and decision-first content

AMARA is organized around the real stay decision, not content volume or keyword inventory.

For Type A location content, the preferred logic is:

**Place -> Overnight consequence -> AMARA fit or limitation -> Verifiable proof -> Guest decision -> Natural next step**

Not every place fact requires an AMARA mention. Not every AMARA connection must be framed as an advantage.

## 10. Conversion integrity

AMARA should not pressure users into booking before the relevant decision is clear.

- Authority pages use advisory next steps.
- Explore pages support discovery and selection.
- Trust pages use confidence-building next steps.
- Conversion pages may use direct booking/action CTAs.

A persistent or secondary booking route is permitted for already-qualified users when it does not displace the dominant page job.

## 11. Multilingual source of truth

AMARA supports English, German, Spanish, Dutch and Swedish.

The cross-language source of truth is not a mandatory master language.

Shared and mandatory across languages are:

- verified facts;
- page job and dominant outcome;
- claim boundaries;
- required information and required topics;
- supporting evidence;
- conceptual search intent;
- conversion intent;
- structural ownership;
- meaning depth and material nuance.

No locale may shorten away required information, weaken factual meaning, remove material nuance, or omit a required topic merely to sound more natural.

Localized independently are sentences, syntax, rhythm, idiom, headline phrasing, natural keyword vocabulary and market-appropriate directness.

Locale-specific examples, emphasis or additional depth are allowed only when the approved locale brief, search evidence, legal context or another explicit evidence source justifies the difference. Such variation must never remove or dilute shared required information.

English may be used as a practical semantic working reference when useful, but it is not a mandatory sentence or content master for the other locales.

## 12. Protected contracts, not permanent freezes

Shared runtime owners, route/link infrastructure, navigation, design tokens, image pipelines and similar high-risk systems may be designated protected contracts.

Protected means the current owner/rationale are known, changes require explicit alignment, migration impact is understood and validation is proportionate.

Protected does not mean permanently correct. Historical mechanisms must not survive solely because they are old, already implemented or defended by a guardrail.

## 13. Decision hierarchy

When choices conflict:

1. factual, legal and safety integrity;
2. integrity of the justified current system;
3. user decision clarity;
4. brand clarity and trust;
5. architectural consistency and scalability;
6. SEO value;
7. design preference;
8. implementation convenience.

## 14. Documentation activation principle

Canonical Markdown in the approved repository branch is the source of truth. A document is ACTIVE when:

1. its approved canonical Markdown exists on the active branch;
2. the AMARA Register lists that version as ACTIVE.

PDFs and ChatGPT project attachments are optional snapshots/backups. Their presence, absence or freshness does not determine activation.

## 15. Strategic definition of done

A public content page is strategically complete when its dominant job is explicit, its audience and hierarchy are understood, its main uncertainty is materially reduced, claims are supportable, secondary content remains subordinate, an appropriate next step exists and no other page's primary ownership has been displaced.

## Revision history

| Version | Timestamp | Change | Decision refs | Commit |
|---|---|---|---|---|
| 5.0.0 | 2026-08-13 | Consolidated Master V4.2 and Core V4; introduced dominant-job and multilingual SSOT reform direction. | DR-DOC-003, DR-SURFACE-001 | historical package snapshot |
| 5.1.0 | 2026-08-14T09:28:00+02:00 | **ACTIVE.** Established the repository-Markdown SSOT/revision-control model; clarified Astro-only as the website-runtime contract while preserving governed external operational boundaries; clarified multilingual SSOT so meaning depth, required information and material nuance remain mandatory across locales. | DR-DOC-001, DR-DOC-005, DR-PLATFORM-001, DR-BOOK-001 | 5c59674 |
| 5.1.1 | 2026-08-14T12:59:47+02:00 | Corrected stale bootstrap metadata to reflect the already-active canonical SSOT; no strategic content changed. | DR-DOC-006 | this revision |
| 5.2.0 | 2026-08-23T19:30:21+02:00 | Restored AMARA — Romantic Hideaways and special places for shared time as a couple as the primary hospitality brand core; placed the destination, trust, stays and direct-booking systems in their supporting role; and established the property-specific proof and capacity boundaries. | DR-BRAND-001 | this revision |
| 5.2.1 | 2026-12-16T08:57:00+01:00 | Record Workers Static Assets as the delivery layer for both environments. | DR-PLATFORM-001 | this revision |
