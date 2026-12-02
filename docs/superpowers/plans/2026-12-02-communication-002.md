# Communication 002 and README cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish the next deeply explained, source-illustrated Communication lesson in Korean and full English, and remove the two root README announcements requested by the user.

**Architecture:** Continue the existing Astro MDX series, its original-slide component, nine-stage map and English translation manifest. Read the five contiguous source slides before writing; use original slide exports plus independently sourced explanatory examples. Retain the existing site and CI architecture.

**Tech Stack:** Astro 6, MDX, existing Math/CommunicationSlide components, pnpm 10.19.0, existing Chrome reader audits and GitHub Pages.

**Spec:** `docs/communication/episode-002-spec.md`

## Global Constraints

- Source range is Kurose/Ross 9e Chapter 1 V9.0 (June 2025), slides **1-9–1-13 inclusive**; next unread **1-14**.
- Slug is `communication-002-network-edge-and-access`; series id `communication`, order `2`; stage 1 owns orders `[1, 2]`.
- All five original slide images appear in order, before their explanations, with edition/source/copyright and static-font-rendering disclosure.
- Every Korean explanation, assumption, worked example, exercise and equation has its full English counterpart.
- Remove only the root README blocks headed `AI Benchmark 집필 재개` and `Research series plans`; preserve their referenced documents.
- Real remote `sourceCommit` and exact SHA-256 hashes are required for the final English manifest; controller supplies the source snapshot.
- No new dependency, workflow, unrelated content edit, fabricated source coverage, official-PDF claim or future-post public link.
- Use `corepack pnpm` 10.19.0 and the existing pnpm shim at `/workspace/scratch/c97c0c8f5060/communication-tools` when a script invokes pnpm internally.

## Review Focus

- Adding an episode must not change the original 001 image path, eager/lazy behavior, five equations or nine-stage layout; existing 001 reader audit remains active.
- A local host-to-host flow may bypass the first router only under stated same-link/subnet/VLAN assumptions; no categorical 'local means unrouted' claim.
- Capacity sums, service rate, PHY rate, payload rate and radio airtime use compatible units and explicit simplifying assumptions; average stability does not imply a latency bound.
- All five source frames and diagrams are complete, ordered, legible and correctly mapped; the 8e video and 9e PPT are not conflated.
- README cleanup and paired episode links must coexist with concurrent GNN/AI Benchmark work already on main.

---

### Task 1: Implement the complete paired lesson and requested cleanup

**Files:**
- Create `spaceship-ui/site/content/posts/communication-002-network-edge-and-access.mdx`.
- Create `spaceship-ui/site/content/english/en-communication-002-network-edge-and-access.mdx`.
- Create `spaceship-ui/site/assets/assets/posts/communication-002-network-edge-and-access/slide-09.webp` through `slide-13.webp`.
- Modify `spaceship-ui/src/components/post/CommunicationSlide.astro`, `spaceship-ui/src/data/communication-series.json`, `spaceship-ui/site/english-edition.json`.
- Modify `scripts/normalize_tags_current.py` only to register episode 002 with the existing taxonomy contract.
- Modify the existing communication reader audit and its existing `browser-series-table-audit.mjs` entry point only as needed to cover episode 002 as well as 001 without duplicating the audit logic.
- Modify `README.md`, `docs/communication/README.md`, `THIRD_PARTY_NOTICES.md` as needed.
- Create `docs/communication/episode-002-source-audit.md`; keep the spec/plan as the source of scope.

**Interfaces:**
- Consumes the spec, existing 001 post/component/metadata, the controller's verified source research, `/workspace/scratch/c97c0c8f5060/communication-002-source-research.md`, and static slide exports `/workspace/scratch/c97c0c8f5060/communication-assets-002/slide-09.webp` through `slide-13.webp` with rendering note.
- Produces two complete MDX routes, source mapping/continuation records and a backward-compatible `CommunicationSlide` input: optional `assetSlug` defaulting to `communication-001-internet-and-protocols` and optional `firstSlide` defaulting to `1`. Episode 002 passes `assetSlug="communication-002-network-edge-and-access"` and `firstSlide={9}`; existing calls stay valid.
- Produces reader-audit evidence for both languages at 390px and 1440px, five decoded 1920×1080 images for 002, valid rendered math, no page overflow, 001→002 navigation, correct pair links and actual Writing catalog membership.

- [x] **Step 1: Read the task spec and input evidence.** Inspect every original slide and source mapping; read enough of 001 to continue its results without retelling it. Check the supplied source report against the actual source URLs and image content.
- [x] **Step 2: Write the Korean lesson and full English translation.** Follow source order and the required reader outcomes. Use original calculations with explicit assumptions and independent recomputation, a route/resource comparison table, worked self-checks and a bounded observation exercise. Use source links near supported claims, not an unconnected bibliography. Use the established Math component; avoid CommonMark emphasis closing immediately before Korean particles if it fails rendering.
- [x] **Step 3: Integrate assets, metadata and cleanup.** Copy only verified WebP exports into the episode directory, extend the component inputs above, register order 2, remove the exact root README blocks and update attribution/source coverage/continuation records. Preserve all unrelated main changes and existing 001 copy.
- [x] **Step 4: Pin translation provenance.** When final Korean bytes are ready, notify the controller with the path and SHA-256. The controller creates a remote source snapshot and returns its SHA. Set the manifest's sourceCommit and actual final Korean/English hashes; if Korean bytes change afterward, request a new snapshot before final reporting.
- [x] **Step 5: Extend meaningful reader validation.** Reuse the current communication audit logic for 002 and keep 001 coverage. Verify image order, full-size source links, decoding/dimensions, first eager image, math errors, paired language URLs, published Previous/Next membership, nine stages and responsive geometry. Do not assert that 002 is forever the last episode.
- [x] **Step 6: Verify locally and self-review.** Run focused post/SEO/taxonomy/language/English checks, lint/type checks, and one build/rendered-markdown audit with the pinned manager. Some contracts require `dist`; run those after build. Record exact commands/results and any pre-existing warnings. Local Chromium is unavailable; CI's existing Chrome runner provides visual gate evidence, and controller checks the published site. Do not retry alternate browser binaries or call an unrun check passed.
- [x] **Step 7: Commit and report.** Commit only the scoped changes. Report source coverage, arithmetic/parity evidence, file list and checks in the task report; explicitly flag limitations. The controller runs fresh task review, one whole-branch review, CI/merge/deploy/live verification and final continuation evidence.

### Integration gate correction

- [x] Apply the existing motion-readiness wait in `spaceship-ui/scripts/browser-renderer-audit-v2.mjs` before Home's one-shot focus and pointer input. Two earlier runs timed out at shared-state synchronization. Final CI recorded readiness `false` before the wait and `true` at input, followed by successful synchronization. [Home smoke job](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46859060366/job/143384853388)

## Controller publication sequence

- [x] Review the task's committed diff against the spec and complete the bounded corrections and re-review.
- [x] Run one final whole-branch review and resolve the remaining finding in a scoped re-review.
- [x] Push the reviewed tree with source snapshot `16a073d681dc68802381c57347253d2925d4f2b1` in its ancestry. All 20 Blog CI jobs passed for the reviewed candidate. [Blog CI](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46859060366)
- [x] Merge the reviewed PR while preserving the latest AI Benchmark 09 handoff. Merge commit `fa29c414695bb2ccd62899219cd8af2cd8b256a4`. [PR #256](https://github.com/JJo-0/JJo-0.github.io/pull/256)
- [x] Observe the Pages deployment and inspect the Korean and English public pages, images, math, language switching and navigation. The deployment workflow passed all 13 jobs and completed at 2026-12-02 19:34:30 KST. [Pages run](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46860946213)
- [x] Record the observed deployment and public verification. The next source position is slide 1-14. [Release record](../../communication/episode-002-release.md)
- [x] Remove this plan's temporary SDD workspace after preserving its decisions, review outcomes and release evidence in PR #256 and the release record.
