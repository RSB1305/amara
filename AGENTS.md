# AGENTS.md — AMARA Daily Operating Contract

## Daily gateway

`AGENTS.md` is the sufficient operating context for normal Class 0–2 work.

The operator's current request is the only active work order. Handovers, TODOs, audits, inventories, maintenance notes and suggested next steps are context only unless the operator explicitly selects them.

Do not automatically read `docs/AMARA_REGISTER.md` or owner documents. Read the Register and the relevant owner only when:

- the operator requests architecture or SSOT work;
- the task would change a protected contract; or
- implementation reveals a concrete contradiction or uncertainty.

Documentation is reference material, not a cumulative checklist. Using an existing approved page family, route pattern, registry/resolver, component pattern or localization structure is normal implementation, not an architecture change.

## Hosting and releases — Cloudflare Workers only

Since 2026-12-16, **Cloudflare Workers Static Assets is the only hosting and deployment platform for AMARA** (DR-PLATFORM-002). Astro still builds the site. Use `npm run dev` for authoring and `npm run preview` after a build to test the Worker locally.

- **Staging** — `staging` deploys to [the protected staging site](https://amara-lodging-migration-staging.rob-boehmer.workers.dev/en). Use this address for review links. Keep Cloudflare Access enabled.
- **Production** — `main` deploys to [amara-lodging.es](https://amara-lodging.es/en). Each branch updates only its own Worker.
- Use [GitHub Actions · Check](.github/workflows/check.yml) for releases. Verify the target branch, commit and successful `deploy` job before reporting a release as live.
- Cloudflare Pages is retired. Never deploy to Pages, re-enable its builds or use a `pages.dev` address for review. The retained deployments are historical snapshots. Follow the [Workers runbook](docs/CLOUDFLARE-WORKERS-DEPLOY.md) for rollback.

## Mission

Build AMARA as a premium-feeling Astro website with simple, repeatable architecture: standardized patterns, pragmatic reuse, calm professional output and no overengineering.

Public editorial and design work must preserve the active Constitution brand core: **AMARA — Romantic Hideaways — special places for shared time as a couple.** This is a brand positioning, not a claim that every stay has every romantic feature; property-specific claims remain evidence-based.

## AMARA FAST

FAST is the default for normal Class 0–2 work:

**understand -> implement -> targeted validate -> exact stage -> atomic local commit**

The operator's direct implementation request is confirmation. Ask only when unresolved ambiguity would materially change the result, create substantial avoidable rework or trigger an irreversible/high-risk action.

- Keep scope narrow and preserve unrelated work.
- Use repository reality for current-state questions; ignore stale inventories and do not repair them incidentally.
- Reuse approved layouts, components, tokens, content structures and page-family patterns.
- Do not create new documentation, tests, audit scripts, validation utilities, inventories, npm checks or guardrails unless the operator requests them as deliverables. Existing relevant tooling may be used.
- No mandatory second-agent review, post-fix re-review, full production build or five-locale browser matrix for normal Class 0–2 work.
- A successful targeted check closes a normal task.
- Validation is not cumulative: choose the single smallest sufficient path. Do not routinely run `typecheck` -> `check` -> `build`; `npm run build` already runs its production prebuild/postbuild gates.
- A normal FAST task should usually deliver its result within roughly 5–10 minutes total. If it will not, report the concrete blocker instead of expanding the process.
- End result-first. Do not offer optional process, audit, tooling or validation work; offer only meaningful content/product/scope choices when a choice is genuinely needed.

## Change classes and protected triggers

- **Class 0:** micro edits with no semantic, layout or runtime impact.
- **Class 1:** content changes in existing fields that preserve page job, structure, route and runtime contracts.
- **Class 2:** bounded local page/composition/presentation changes that do not change shared owners.
- **Class 3:** changes to the system itself, including resolver semantics, canonical/hreflang architecture, route ownership, Link Registry semantics, global navigation, broadly shared infrastructure/components, global CSS/tokens, analytics/consent or booking/checkout architecture.

Class 3 and protected-contract work requires the Register, relevant owner and explicit alignment. If ordinary implementation unexpectedly reaches that boundary, stop and report the decision point.

Classify the change by the owner or contract actually being changed, not by shared infrastructure that a local consumer merely uses. A local, behavior-preserving cleanup is not Class 3 solely because it references a shared component, global style or token. It becomes Class 3 when the shared owner or contract itself changes.

## Implementation rules

- Prefer existing AMARA architecture. Do not create parallel systems, duplicate authoring models or speculative abstractions.
- AMARA uses one mobile-first responsive design system. The mobile composition is the canonical source layout; larger viewports progressively enhance space, imagery and columns without changing semantic order, dominant job or conversion path.
- Preserve hierarchy, section rhythm, spacing, typography and component consistency. Do not redesign during cleanup or refactoring unless redesign is the objective.
- Public editorial heroes use a concise H1 that occupies no more than two visible lines at the reference mobile and desktop viewports. The H1 names the page subject; a medium subtitle carries the positioning or promise, and the explanatory/direct-answer text follows beneath it. Curate the copy in every locale; never enforce the limit by clipping or truncating the heading.
- Shared Navigation, Footer, Hero, FAQ, CTA and Layout changes have broad blast radius; keep them minimal and validate representative consumers.
- Equal-surface page sections use the single centrally owned inset separator: the line aligns with the page content gutter and never reaches the outer edge of the white page surface. `AmaraSection` applies this geometry automatically to plain default/compact sections; page-local divider switches and full-width outer rules are prohibited. Editorial boxes, display bands, CTA panels, prose, pull quotes, bylines and provenance blocks carry no decorative top/bottom edge rules. Structural borders remain permitted where lists, tables, controls or media frames require them for comprehension or interaction. `check:section-boundary-policy` (prebuild and `npm run check`) fails the build for any page-gutter band (`px-6 md:px-12`) that carries `border-t`, `border-b` or `border-y`.
- Public routes are declared once in `src/lib/publicRouteManifest.mjs` (language-neutral key, parent, page family, native path per locale) and rendered by the two catch-all pages through `src/pages/_routes/PublicRoutePage.astro`; do not add explicit route files. Use existing `linkRegistry.ts` and `routeOwnership.ts` contracts where applicable. Do not invent silent fallbacks, aliases or token behavior.
- Text size, weight, tracking and case come from the typography roles in `src/styles/global.css`. A typographic arbitrary Tailwind value fails `check:typography-policy` unless it is deliberately recorded in the baseline. A treatment used at more than one call site is a role, not a repeated recipe.
- Keep Astro simple and client JavaScript minimal unless it provides a concrete user benefit.
- Code must be production-ready, narrow and consistent with project conventions. Comments explain architectural intent in professional English.

## Localization

Content modules localize at the leaf: the module describes the page once and each authored string carries its five locales, using `LocalizedText` and its siblings from `src/types/content.ts` (`DR-CONTENT-STRUCT-001`). Modules still carrying one copy of the page shape per language are migrated when they are materially revised, not in a separate campaign.

The five locales of a module must carry the same **semantic units**: every key exists in every locale, and lists of units — FAQ entries, cards, themes, sections, CTA blocks — hold the same number of entries. Where those entries carry a stable `id`, `token`, `key` or `slug`, identity and order are enforced too. Where they do not, only the count and field shape are checked, so give a new list of units an id. A contract test enforces this and records the gaps that exist today. A recorded gap is closed by authored copy in the missing languages, never by deriving one locale from another.

A list whose *selection* is a deliberate decision about a market declares itself with `MARKET_CURATED` next to the data. That exempts it from identity parity and nothing else, and it must not be used on a list that has simply drifted apart.

**Prose segmentation is not a semantic unit.** Splitting one paragraph into two, or joining two into one, is what a natural translation does and is expressly allowed; the parity test does not compare the length of a prose list. Use `LocalizedTextList` for running text and an identified list of objects for units that must correspond.

The cross-language SSOT is facts, page job, evidence, claim boundaries, required information/topics, conversion intent, meaning depth and material nuance. English may be a working reference but is not a mandatory master language.

Every locale must be natural and market-native. Do not shorten away required information, weaken meaning or remove material nuance. Use correct visible-language characters; infrastructure identifiers follow the active route contract.

For new or materially revised guest-facing wording, apply `TR-CONTENT-010` within the existing editorial check. Read each affected locale independently as a first-time visitor, then verify the meaning against the approved facts. Use the existing source for changing values. Distinguish self-review, independent AI review and human native-speaker approval.

New and materially revised public editorial copy must pass the **people-first host-language gate** (`TR-CONTENT-008`). Write as a relaxed, knowledgeable host would speak to guests: answer the concrete question, use plain verbs and keep only facts, consequences, truthful scenes, limitations or useful actions. Public editorial copy states directly what AMARA, a stay, a place or an experience offers; never define its value through denial, rejection or a contrast with what it is not. Phrases such as `not a ranking`, `not a generic list`, `not only X` and their localized equivalents fail the gate and are replaced by the concrete positive offer, fact, detail or scene. Repeated decision rhetoric (`choose`, `plan`, `compare`), guide or hub metasprache, paragraphs that merely restate a topic, and card series forced into the same translated sentence template are failures. Use an imperative only for a real guest action. A large section or presentation stage requires a correspondingly important content idea; otherwise combine or remove it. Read the rendered page aloud and ask whether the host would naturally say it. If not, rewrite or delete it.

**House style (operational reading of `TR-CONTENT-008`, binding since the 2026-09-08 rework of all public pages).** The host does the work, the guest decides: state what is, name where and when, and leave the choice to the reader. Concretely: one reservation per page, at the end, never a disclaimer per paragraph; a check request only with a place or a time (“the signs at the car park”, “the buoys in June”), at most two per page; no sentence about what something is not; no “honestly” or its equivalents, except the approved “Ehrlich dazu / Ehrlich bleibt” verdict pattern on the where-to-stay pages; scene before category (“Calahonda before ten, when the light falls on the white houses” before “central cove”); answers instead of tasks (“the car park is 400 m away” instead of “compare parking options”); every fact once per page; every page ends at AMARA (the stay, the terrace, the walk home); editorial process stays behind the stage — sources are a link list under “Where the details come from”, the byline carries one line “As of <month year>”, and no page describes itself as a guide, a service or a research result. Numbers only where they change a decision, as ranges where the value varies by person or season. Translations carry this tone natively; they are not word-for-word renderings of the German. Browser specs pin the wording of the guest-access intro (DE and EN) and the module order of the arrival guides; a text change there updates the spec in the same commit.

Every public editorial page speaks from AMARA's collective first-person host perspective: we/us/our and the natural equivalents in EN, DE, ES, NL and SV. Never narrate AMARA, its hosts or Robert from outside in the third person; named people remain visible through the byline and author metadata. Every guest address is plural: German uses ihr/euch/euer consistently, with the corresponding native plural forms in the other locales. Natural pronoun omission may preserve fluent language, but it never changes the collective-host-to-plural-guests perspective. This voice must not turn researched or third-party evidence into an invented first-party observation.

New and materially revised public editorial copy uses **experiential authority** (`TR-CONTENT-005`): place guests in a concrete, truthful situation and connect the relevant scene or condition to movement, choice, stay consequence and a useful next step. Prefer active verbs and specific verified detail to distant category language. Do not invent atmosphere or first-party experience, and do not weaken the page job, direct answer, evidence, caveats, safety or provenance. Calibrate the technique to the page type; utility, legal, system and safety-critical copy prioritizes instruction clarity. A micro correction does not trigger an adjacent rewrite.

A public page whose dominant job answers a clear question opens with a **self-contained direct answer** (`TR-CONTENT-006`): roughly 60–130 words immediately after the H1, before hero media and before any section, readable on its own, carrying the values a guest decides on. Take those values from `knowledge/`, with the check date where volatility is medium or high. State no value the evidence does not support — omit it rather than estimate it — and avoid precision that is not true for most readers: where something varies by person or season, give the range or the consequence, not a point value. The word range is an authoring target; each locale writes it natively and may differ in length. Utility, legal, system, entry and safety-critical surfaces are out of scope.

Where a page compares two or more options across the **same named attributes**, emit that comparison as a table or an identified list rather than prose (`TR-CONTENT-007`). An attribute the evidence does not cover is omitted or marked unknown, never estimated to complete a row. Surrounding editorial copy stays prose.

A link from one public page to another carries the **chain that justifies it** (`TR-CONTENT-009`): the condition this page established, the consequence for the stay, the criterion a guest would then apply, and the verified fact that answers it, whether the destination page carries that fact or it is a property fact attributed to the stays it applies to. Naming the destination's topic, repeating its title or telling guests to go and consult it fails the rule. Claim no criterion the evidence does not carry, and attribute a feature only some units have to those units by name. Where the chain cannot be written from evidence, remove the handoff and record the gap in `knowledge/` rather than filling it with a topical label. Navigation chrome and utility, legal, system and entry surfaces are out of scope.

The canonical header availability action uses the shared calendar-check icon in a circular button at every viewport.
On solid headers, the circle uses the desktop Last Minute link's text color (`--color-primary`) with a white calendar mark.
Over hero imagery, the circle is white with a dark calendar mark. The action keeps a native localized accessible label
in EN, DE, ES, NL and SV. The mobile menu retains the visible localized label.

## Consolidation slot

FAST optimizes each task locally, which is right for the task and, repeated often enough, produces duplication no single task is responsible for. This slot is the counterweight (`DR-EXEC-009`).

After a material release batch, the area that batch actually changed may be reviewed for repeated content, renderer and presentation patterns and consolidated. Within that area this is expected work, not scope creep, and it may touch the shared owners that live inside it.

- The changed area bounds the slot. It is not an opening for repository-wide refactoring.
- Consolidation preserves behaviour. Prove it: compare the built output before and after, and treat a visible difference as a finding rather than an acceptable side effect.
- Where one role has several spellings, fix it at the value most call sites already use, and say in the commit how many sites shift.
- No redesign, no new features, no content shortening. A genuinely distinct page job stays distinct.
- Contracts outside the changed area keep their normal Class 3 alignment requirement.

## FAST preflights

Before creating a new public page, route or guide, run a targeted repository-wide search for probable topic/search-intent duplication. Repository-wide defines search reach, not work scope. Normally use no more than about three targeted searches or 60 seconds, covering likely topic/intent, route/content and registry ownership. Stop on a probable duplicate; otherwise continue. Never create a full inventory for this check.

After a multilingual change intended for all five locales, check only the changed scope for required entries, sections and links across EN, DE, ES, NL and SV. Natural sentence and paragraph differences are allowed. Do not inspect all multilingual repository content or browser-test all five locales by default.

## Task identity and write safety

This gate applies to **every implementation task**, including single-agent work, resumed tasks and documentation changes. It does not depend on the operator explicitly announcing parallel work.

- Before the first write, record the task identity, worker, canonical absolute worktree root, Git directory, expected branch, starting HEAD and bounded file/owner scope in the task conversation. Use the established task assignment; never adopt the branch that happens to be checked out as proof of ownership. A directory called `amara-codex` or `amara-claude` is not a task assignment.
- Immediately before every mutating tool invocation, verify the actual worktree root, Git directory, branch and HEAD against that binding. This includes file edits, formatters, commands that generate files, staging and commits. Run the check inside the same command before command-based mutations and use an explicit working directory or `git -C <expected-root>`. For a separate file-edit tool, perform a fresh check immediately before calling it and target only absolute paths inside the bound worktree. Never batch staging and committing without checking again before the commit.
- A task's own successful commit advances its recorded expected HEAD. Any unexpected root, Git directory, branch or HEAD change is a **hard stop before further writes**. Report expected versus actual values. Do not automatically switch branches, create a replacement worktree, stash, reset, move changes, cherry-pick or redefine the binding to make the check pass. Resume only after the operator explicitly resolves the assignment.
- Recheck the same binding when a task resumes, after a context handover, and before integration. A new turn, compacted context or a generic instruction to continue never authorizes a different worktree or branch. If the binding cannot be recovered, stay read-only until ownership is established.
- When parallel implementation is declared **or observed**, use one dedicated branch and worktree per active task. Never share an implementation directory or commit onto another worker's branch. The primary checkout remains control/integration space; existing tasks and dirty changes are not silently adopted. Read-only inspection and an explicitly assigned rule-maintenance edit do not authorize implementation or a commit on a foreign worker's branch.
- Before staging, inspect the working tree and index. Stage only the bound scope; before committing, verify the complete staged set and `git diff --cached --check`. Unrelated staged changes stop the commit.

This is a mandatory agent execution gate. It is not, by itself, an installed Git hook, filesystem lock or technical sandbox. Do not claim technical enforcement unless an actual enforcement mechanism has been installed and verified.

## Parallel traffic check

When parallel agent work is declared or observed, apply `DR-EXEC-010` before a new implementation task and before integrating or pushing work: spend about 30 seconds maximum on a read-only check of active local worktrees, visible active remote branches or pull requests where available, and scopes declared by the operator or Traffic Controller.

- Stop and report only when another active worker owns the same files or the same shared owner/contract.
- If scopes are separate, proceed immediately.
- Do not turn the check into builds, tests, broad audits, architecture review, lengthy preflight or a new coordination system.

For declared or observed parallel Codex, Claude or Codex Cloud work, apply `DR-EXEC-011` as well:

- One active implementation task owns one dedicated branch and one dedicated Git worktree. Do not share a working directory between agents.
- The primary `main` worktree is control/integration space during parallel work; implementation happens in the task worktrees.
- Name branches by worker and bounded task, for example `codex/<task>`, `claude/<task>` or `codex/cloud-<task>`. A branch identifies provenance, not automatic release readiness.
- Every task records its scope before editing. Same-file or same-owner overlap stops; separate scopes proceed.
- Every Codex Cloud implementation must hand off through its dedicated remote branch and an open pull request. A commit-only reference, patch file, archive, Base64 block, clipboard transfer or other manual artifact transfer is not an accepted handoff. Analysis-only Cloud tasks with no repository changes are exempt. Cloud agents do not merge directly to `main` unless the operator explicitly assigns them the release-controller role.
- Only one release controller integrates and pushes a release batch. Before push it inventories active worktrees, unmerged local branches, visible unmerged remote branches and open pull requests. Every discovered item must be classified as **included**, **waiting** or **intentionally excluded**; unknown work stops the push.
- Integrate all **included** committed work into one release branch from current `origin/main`, resolve conflicts there, run the release validation once, then use one intentional push, pull request and merge. Never use `git push --all` as integration and never absorb uncommitted or unfinished work.
- After merge, remove completed task worktrees and delete merged task branches. Persistent branches are the exception.

Normal parallel work is: **traffic check -> dedicated task worktree -> implement -> targeted validation -> local commit -> READY handoff**. Release is: **inventory -> classify every workstream -> integrate READY commits -> release validation -> one push/PR/merge -> cleanup**. The Governance owner contains the full normative rule.

## External booking boundary

Astro is the sole AMARA website runtime. The active external booking/availability/checkout boundary remains separately governed by `AMARA-BOOKING-ARCHITECTURE.md` and `src/lib/directBooking.ts`. Do not hardcode booking hosts elsewhere, point booking CTAs at an OTA or let operational data overwrite authored AMARA content outside the approved boundary.

## Git and validation

Use the smallest validation that directly tests the changed scope. Full builds belong to a specific whole-site rendering or generated-output risk, applicable Class 3 work, or batch/release boundaries. Merely editing Astro/TypeScript or consuming an existing shared component is not by itself global risk.

For sandboxed PowerShell Astro commands, disable telemetry in the same invocation:

```powershell
$env:ASTRO_TELEMETRY_DISABLED='1'; npm run typecheck
$env:ASTRO_TELEMETRY_DISABLED='1'; $env:PUBLIC_SITE_URL='https://amara-lodging.es'; npm run build
```

Do not precede the build with `npm run check` merely out of habit; the build already invokes the required production lifecycle.

The browser suite (`npm run test:browser`) is a CI job, not a local release step. Every spec starts its own Astro dev server on port 4322 inside the checkout; next to another dev server, or right after a build in the same checkout, that server is unhealthy and every test times out, so a run that should take three minutes takes forty. Run it locally only to reproduce a red CI job, and then in a detached worktree with its own `npm ci` (`git worktree add --detach ../amara-validate <branch>`), removed afterwards. The local config stops after three failures and twelve minutes so a sick environment is visible in minutes; an aborted local run says nothing about the code.

Inspect the working tree, preserve unrelated changes, stage only explicit task files, verify the staged set and `git diff --cached --check`, and make one coherent local commit when requested. Do not push without explicit instruction.

## External build budget and release batching

Local commits consume no external builds. Opening or updating a pull request runs GitHub checks without publishing a preview. A push or merge to `staging` or `main` runs the checks and deploys the corresponding Worker on success, including for documentation-only changes.

- Keep validated Class 0–2 changes and behavior-preserving cleanup commits local by default, and batch them into intentional release points.
- Do not propose or perform a separate push or pull request for every micro change. Typecheck, the build gates and the contract suite run locally before a push; the browser suite is what the pull request's CI is for.
- Before a push, name the commits and their purpose in one line and state which GitHub checks and Worker deployments the batch will trigger.
- Push authorization applies only to the named batch after that cost disclosure. It does not authorize additional update or fix pushes; finish known local corrections first and batch necessary follow-up fixes whenever practical.
- Standing Codex Cloud handoff authorization: explicitly commissioning an implementation in Codex Cloud authorizes exactly one dedicated task-branch push and creation or update of its pull request for handoff, without a separate cost-approval round. State the expected external triggers before the task starts when known. This standing authorization does not permit merge, deployment, unrelated pushes or direct changes to `main`.
- Use targeted validation while accumulating local commits. At the batch boundary run the local release validation once, `npm run build` with `PUBLIC_SITE_URL` plus `npm run test:contracts`, about three minutes, then one branch push, one pull request and one merge for the approved batch. CI runs build and browser suite on the pull request in about eight minutes; report its result and merge on the operator's word. The operator's time between "done" and staging should be that one word, not a waiting period.
- Exceptions require either an urgent production or security need, or an explicit operator override after the external build cost has been disclosed.

## Operator commands

- `AMARA FAST: ...` — minimum-safe FAST execution.
- `AMARA RELEASE BATCH` — report the accumulated scope and expected external build cost, run the release gate once and request approval for one intentional push and pull request.
- `Bitte in die AMARA SSOT aufnehmen: ...` — classify and recommend/place the item in the smallest correct SSOT owner or inbox.
- `AMARA SSOT SYNC` — consolidate pending SSOT items once and update only owners whose normative meaning changed.
- `OK, in die SSOT übernehmen.` — authorize the already-aligned documentation-only canonical update.
- `Bitte AMARA SSOT Audit durchführen.` — audit active owners, decisions, review triggers, duplication and repository/document divergence.

**Simple architecture. Professional signal.**
