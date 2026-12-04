# Communication 003 implementation plan

**Goal:** Publish the next deep Communication lesson, with original slide images before explanation and a complete English counterpart, then verify its public release.

**Architecture:** Continue the existing Astro MDX Communication series, original-slide and Math components, nine-stage map, English manifest and existing browser/CI gates. Use verified original PPT frames and primary-source clarifications without changing the site design.

**Tech Stack:** Astro 6, MDX, existing CommunicationSlide/Math, pnpm 10.19.0, existing Chrome audits and GitHub Pages.

**Spec:** `docs/communication/episode-003-spec.md`

## Global Constraints

- Source range is Kurose/Ross 9e Chapter 1 V9.0 (June 2025), slides **1-14–1-16 inclusive**; next unread **1-17**.
- Slug is `communication-003-cable-fdm-and-dsl`; series id `communication`, order `3`; stage 1 owns orders `[1, 2, 3]`.
- All three original slide images appear in order, before their explanations, with edition/source/copyright and static-font-rendering disclosure.
- Every Korean explanation, assumption, worked example, exercise and equation has its full English counterpart.
- Existing 001/002 content, nine-stage curriculum, root README cleanup and unrelated research documents remain intact.
- Real remote `sourceCommit` and exact SHA-256 hashes are required for the final English manifest; controller supplies the source snapshot.
- No new dependency, workflow, UI redesign, fabricated source coverage, official-PDF claim, future-post public link or measured-rate claim for authored examples.
- Use the package-pinned pnpm 10.19.0 via corepack; node/dependency setup is supplied by the controller.

## Review Focus

- Frequency bandwidth and bit rate have different units; spectral efficiency and overhead factors have explicit layer definitions and are not counted twice.
- The dedicated DSL pair and the shared HFC service group are bounded physical resources; neither alone determines whole-path rate or latency.
- Source schematic channel numbers and printed speed ranges are not contemporary band plans, product offers, technical maxima or guarantees.
- Modern DOCSIS/DSL caveats have verified primary-source support and remain bounded context, not a jump into later chapters.
- All image footer numbers, captions, source mapping, equations, English parity and catalog relationships are complete and consistent.

---

### Task 1: Implement the paired cable, FDM and DSL lesson

**Files:**
- Create `spaceship-ui/site/content/posts/communication-003-cable-fdm-and-dsl.mdx`.
- Create `spaceship-ui/site/content/english/en-communication-003-cable-fdm-and-dsl.mdx`.
- Create `spaceship-ui/site/assets/assets/posts/communication-003-cable-fdm-and-dsl/slide-14.webp` through `slide-16.webp`.
- Modify `spaceship-ui/src/data/communication-series.json`, `spaceship-ui/site/english-edition.json`, `scripts/normalize_tags_current.py` and `spaceship-ui/scripts/browser-communication-audit.mjs` only as needed for the third published episode.
- Modify `docs/communication/README.md` and `THIRD_PARTY_NOTICES.md`; create `docs/communication/episode-003-source-audit.md`.
- Preserve existing reusable components, previous article bodies and root README. The controller owns plan/ledger and final release documentation.

**Interfaces:**
- Read the complete spec and enough of episode 002 plus its audit/release to continue the actual source boundary and format.
- Source inputs: `/workspace/scratch/c97c0c8f5060/communication03-source/source-report.md`, the confirmed corrected `slide-14.webp` through `slide-16.webp` and contact sheet in that directory, and `/workspace/scratch/c97c0c8f5060/communication03-supplements.md`.
- Verified primary URLs in those notes are research leads; inspect relevant passages before citing. Use direct original PPT and official source index links in the article. No uninspected video playback claim.
- Reuse `CommunicationSlide` with `assetSlug="communication-003-cable-fdm-and-dsl"`, `firstSlide={14}` and matching slide values. Figure captions retain original attribution. Leave its existing default behavior untouched.
- Controller handles dependency installation, immutable remote Korean snapshot, PR/CI/merge/deploy/public review. Notify controller when final Korean bytes are stable and send SHA-256; continue useful English/integration work while awaiting its real SHA.

- [ ] **Step 1: Inspect the evidence.** Read the spec, source report and supplementary source note; view every original frame. Confirm channel labels, exact speed ranges and corrected footer numbers. Briefly connect the prior lesson without copying its explanations or numerical examples.
- [ ] **Step 2: Write the Korean lesson and full English translation.** Address every required distinction and reader outcome in the spec with connected, substantial prose. Follow source order. Include at least three fully worked authored examples, a comparison table, observation exercise and answered self-checks. Cite sources near relevant factual claims. Explain every symbol, unit, assumption and model limitation. No arbitrary length padding.
- [ ] **Step 3: Integrate assets and metadata.** Copy only the three corrected full-frame WebPs. Register order 3 in stage 1 and existing taxonomy. Extend source attribution and a precise source/claim/math/parity audit. Record the next unread source accurately; do not claim deployment early.
- [ ] **Step 4: Pin translation provenance.** After notifying the controller of stable Korean bytes, use its actual GitHub sourceCommit and recompute both language hashes. A later Korean edit requires another snapshot; do not invent a provisional sourceCommit and call it verified.
- [ ] **Step 5: Extend focused reader coverage.** Add 003 to the existing audit for both languages and viewports, with exact actual display-math count, images 14–16, stage map and dynamic catalog-derived previous/next checks. Keep 001/002 cases active and avoid redundant new test infrastructure.
- [ ] **Step 6: Verify and self-review.** Run focused post/SEO/taxonomy/language/English-manifest checks and lint/type checks, then one build and relevant dist-dependent audits. Use exact commands/results in the report. CI's existing Chrome suite covers browser geometry; do not claim an unrun local browser audit passed. Inspect the complete diff for scope, substantive depth and parity.
- [ ] **Step 7: Commit and report.** Commit only this task's scoped edits; report status, commits, checks and concerns at the assigned report path. Do not spawn subagents or reviewers. The controller dispatches fresh task review and the single whole-branch review.

## Controller publication sequence

- [ ] Complete the source and interface preflight, task review and any bounded corrections.
- [ ] Complete one final whole-branch review and its scoped corrections, if any.
- [ ] Publish the reviewed tree with the immutable Korean snapshot in its ancestry and open a reviewable PR.
- [ ] Observe existing CI on the exact candidate and merge the reviewed PR without losing unrelated main changes.
- [ ] Observe Pages deployment and inspect actual public Korean/English pages, images, math, language switching, Writing membership and previous/next navigation.
- [ ] Record release evidence, date and next unread slide 1-17; preserve review rulings and remove only this plan's temporary SDD workspace.

## Verification environment ruling — 2026-12-04

Local frozen-lockfile dependency installation was repeatedly terminated with exit 137. The final bounded diagnostic used one pnpm worker, a 192 MB Node heap and an owned temporary directory, and still received SIGKILL after 1.5 seconds (child peak RSS 147,612 KiB); the cause is unconfirmed. Source-only checks, original image decoding/hashes, arithmetic, translation structure and diff checks can run locally and did run. Package-dependent lint/type/build, rendered-page and browser gates move to the repository's existing GitHub CI on the exact candidate. This relocates execution without waiving a gate or changing dependencies, code or workflows. A draft candidate may be opened after the task's source review so CI can run while the final branch review completes; merge and publication require successful CI and clean reviews.
