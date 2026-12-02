# Communication 001 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish the first deep, original-slide-led communications lesson and establish its nine-stage series navigation.

**Architecture:** Extend the existing Astro MDX post and English-edition patterns with a small source-slide component and a data-driven nine-stage series map. Use local WebP derivatives of verified official PPT slides; keep editorial provenance and continuation records in docs/communication.

**Tech Stack:** Existing Astro 6 / MDX / TypeScript / KaTeX / pnpm 10.19.0 stack. No new dependencies.

**Spec:** docs/communication/episode-001-spec.md; approved curriculum docs/communication/series-design.md.

## Global Constraints

- Publish episode 001 only, as a complete Korean article and full English counterpart; preserve nine stages, 32 modules and 284 learning units as a curriculum rather than a fixed post count.
- Every published episode requires real PPT/slides or YouTube lecture material; books and reference documents supplement that material.
- Episode 001 uses Kurose/Ross 9e Chapter 1 V9.0 (June 2025), slides 1-1 through 1-8 inclusive, shown in source order before the corresponding explanation.
- Images are static exports of the original PPTX; preserve source content, disclose rendering/font substitution, and credit © 1996–2025 J.F. Kurose and K.W. Ross. All Rights Reserved.
- Korean is the primary text, with English technical terms defined; the English edition contains the same full lesson, examples, equations, images and source qualifications.
- No new dependencies, no unrelated refactors, no fabricated source versions, no invented video timestamps, and no links to unpublished posts.
- Source ranges and applied calculations must be traceable. The next unread source slide is 1-9, with tentative next range 1-9–1-13.

## Review Focus

- A first-time reader sees original source images in the correct order and can distinguish source content from the author's camera/robot examples.
- Technical simplifications do not imply all HTTP uses TCP, a TCP acknowledgement proves application execution, a codec is a transport, or all RFCs are standards.
- Korean and English switch correctly and give equivalent source scope and worked examples.
- At 390 px and desktop widths, images, math, tables and the stage map remain readable without page overflow.
- Published episode navigation works while planned stages remain unlinked; article count is not confused with curriculum units.

## Task 1: Write and integrate the complete first lesson

**Working directory:** /workspace/scratch/c97c0c8f5060/communication-blog

**Read these contextual files, not the whole plan:** docs/communication/episode-001-spec.md; docs/communication/episode-001-source-audit.md; the stage table and M01–M02 of docs/communication/series-design.md; existing source post components and adjacent AI Benchmark posts; CONTENT_POLICY.md; the existing translation-pair format in spaceship-ui/site/english-edition.json. The blog editorial skill is /home/agent/.codex/skills/remote-skills/skill-6b084a45c47c8191ac379fb010abc46f/SKILL.md and references/editorial.md.

**Files:**
- Create spaceship-ui/site/content/posts/communication-001-internet-and-protocols.mdx.
- Create spaceship-ui/site/content/english/en-communication-001-internet-and-protocols.mdx.
- Create spaceship-ui/src/components/post/CommunicationSlide.astro and spaceship-ui/src/components/CommunicationSeriesMap.astro.
- Create spaceship-ui/src/data/communication-series.json.
- Modify spaceship-ui/src/components/SeriesNavigation.astro, spaceship-ui/src/components/GroupedWritingList.astro, spaceship-ui/src/lib/english-series.ts and spaceship-ui/site/english-edition.json only as needed for the new series.
- Add the eight verified slide assets under spaceship-ui/site/assets/assets/posts/communication-001-internet-and-protocols/.
- Update THIRD_PARTY_NOTICES.md and docs/communication/README.md; retain the supplied design/spec/source-audit documents. Correct the audit's sample attribution wording to disclose static rendering, not literal visual identity.
- Add one focused browser-audit script only if the existing harness cannot directly inspect these routes and eight images. Do not build a generic framework or cosmetic snapshot tests.

**Interfaces and exact identifiers:**
- series.id: communication; series.order: 1; category: software-engineering-cs; subcategory: computer-networks; type: study-note; pubDate: 2026-12-02; publicationTimeZone: Asia/Seoul; draft: false; researchFeatured: false; showCTA: false; showComments: false.
- Korean and English slug: communication-001-internet-and-protocols. Language routes follow the existing site, /posts/<slug>/ and /en/posts/<slug>/.
- Suggested Korean title: 통신 001 — 인터넷의 구성과 프로토콜의 역할. Choose a coherent English counterpart. Tags: computer-networks, internet, protocols, robotics (2–5 semantic tags; these four fit).
- Source assets will be available at /workspace/scratch/c97c0c8f5060/communication-assets/final/slide-01.webp through slide-08.webp. Controller will notify when visually verified. Work on text/integration while they are prepared; do not use earlier broken exports or invent an image. Source PPTX is /tmp/jho_chapter1_v9.pptx.
- Original PPTX URL: https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx ; source index https://gaia.cs.umass.edu/kurose_ross/ppt.php ; supplementary official video https://www.youtube.com/watch?v=74sEFYBBRAY (8e-based; not a 9e video).
- CommunicationSlide must render a complete readable image at native aspect ratio, meaningful alt text, visible slide number, source/edition/copyright caption, original-source link and a way to open the image at full size. It is server-rendered, with no new client JavaScript. Do not misuse the ETH-specific LectureSlide or StanfordSlide components. Images 1920×1080. Avoid lazy-loading the first source image; lazy-load later ones.
- Nine stages and modules, in order: 공통 출발점 M01–M02; 정보의 한계 M03–M04; 신호와 무선 M05–M09; 인터넷 공통 기반 M10–M15; 영상과 실시간 미디어 M16–M19; 메시지와 분산 서비스 M20–M21; 로봇과 산업 통신 M22–M24; 고성능 통신과 AI M25–M29; 연구 확장과 종합 M30–M32. English names must be natural equivalents. Curriculum has 284 learning units but no fixed article total. The public map can use collapsed native details and highlight stage 1/current episode. Planned stages have no fake links. Group Communication in Writing even with one published entry.

**Content requirements:**
- Lead with the reader's concrete camera/robot/server question and a short transparent source/edition card. Then present all original slides 1–8 in sequence, each immediately followed by its own explanation, including the cover/agenda. The article remains connected prose with local subheadings, not eight mini-summaries or an acronym catalogue. Seek roughly 20,000–30,000 Korean text characters where useful; depth and coherent scope take priority over a mechanical length threshold. The English article is a full translation, not a summary.
- Slide 1: identify the actual book/deck and explain this episode's question and what follows. Slide 2: read the chapter agenda and distinguish this episode from future sections, while explaining the series's learning approach concretely.
- Slide 3: read the network drawing from an endpoint across links and forwarding devices; define host/end system, process, link, router/switch, packets and network ownership. A household router can combine several roles; do not imply each drawn role requires one physical box. Internet is not the Web, and a LAN can communicate without an Internet connection. Explain bandwidth in this picture as bit/s, distinct from frequency bandwidth and measured end-to-end throughput.
- Slide 4: devices in the source are historical examples rather than current product recommendations. Develop camera/robot/sensor traffic as different communication objectives: payload quantity, update timing, correctness and consequence. Define frames versus network packets only enough for this foundation. Do not teach later codec/real-time modules in full.
- Slide 5: trace network-of-networks, ISP and content-provider roles; explain distributed operation and interoperation through protocols. RFC is a document series, not synonymous with standard. Use the IETF official RFC page for that qualification. Introduce H.265 as video coding, WebRTC as real-time communication APIs/protocol ecosystem, and MQTT as messaging; do not portray them as interchangeable competitors or promise a browser's H.265 support.
- Slide 6: distinguish infrastructure view, transport service and application behavior; introduce processes/interfaces/sockets carefully. Include an original worked payload calculation with all assumptions: 1920×1080 pixels, RGB 8 bits/channel (24 bits/pixel), 30 frames/s, uncompressed, decimal bit/s. One frame = 6,220,800 bytes = 49,766,400 bits; one camera = 1,492,992,000 bit/s; four = 5,971,968,000 bit/s. These exclude headers, padding and compression, and are not measured camera behavior. Explain what a nominal 1 Gbit/s link comparison does and does not prove; avoid deriving codec bitrate from resolution alone. Use the site's Math component, define every variable and show intermediate units. Other small calculations only if they serve the source's question.
- Slide 7: protocol = message format, order, and event-triggered actions. A brief original camera-control teaching protocol (request id, response, timeout, duplicate decision) should make rules operational. Label it illustrative, not a standard. A table of state/event/action or precise prose can show what a JSON schema alone omits. Distinguish arrival, decoding, acceptance and execution; retries do not automatically make physical actions safe. Stay conceptual, not executable actuator control code.
- Slide 8: read both human and network sequences top-to-bottom, explaining the common meaning and where the analogy stops. The source has simplified TCP request/response arrows: explicitly note the usual SYN/SYN-ACK/ACK handshake using RFC 9293 §3.5, not a real two-packet trace. GET/file is explanatory HTTP-over-TCP, not all HTTP; HTTP/3 uses QUIC (RFC 9114). HTTPS/TLS and persistent connections are only scope qualifications, not promised packet counts. Do not invent timing from unscaled arrows. Show how to reason about a missing response without claiming it proves whether the application acted.
- End with a camera→server synthesis and 3–5 worked review questions (answers included), source references with precise sections, and a concrete next question about network edge/access networks. No 'click next' link to an unpublished episode. Book depth comes from explaining mechanisms, assumptions and limits, not repeating the same distinctions.
- Primary source captions and adjacent official reference links support factual claims. Original arithmetic and hypothetical examples are identified as author-created. Additional official sources can be verified if necessary; do not use unsourced latest-product claims.
- Add complete translation metadata and content hashes following existing site conventions. Preserve exact numerical examples, static-rendering attribution and edition warning in English.

**Steps and verification:**
- [ ] Inspect relevant schema/components and write the bilingual lesson with precise source mapping.
- [ ] Add the verified eight assets, minimal source component, series data/map and existing navigation integration.
- [ ] Add attribution and a resume ledger: published source range 1-1–1-8, next unread 1-9, tentative next range 1-9–1-13; explicit publication state pending until controller verifies live deployment.
- [ ] Use corepack pnpm (pinned 10.19.0) for commands. Controller is installing dependencies. Run pnpm lint, pnpm check, pnpm seo:check, pnpm post:check, pnpm taxonomy:check, pnpm series:check, pnpm language:check and pnpm english-series:check once after implementation. Preserve command/exit evidence. The controller owns production build, whole content gates and rendered desktop/mobile QA to avoid duplicate work.
- [ ] Self-review source order, technical qualifications, translation equivalence, image sizing, link/metadata validity, and scoped diff. Commit all intended task files including supplied docs, but no scratch exports, full PPTX/PDF, dependency/lock changes or unrelated files. No pushing or merging: the controller handles the authorized publication.
- [ ] Write full report with commit IDs, changed files, checks and any remaining concerns to the path supplied by the controller; return the short status contract only.

**Binding constraints:** Publish one episode, with the eight original source slides in order, Korean plus full English, accurate attribution, nine-stage map without fake links, and no new dependencies. Do not spawn other agents. Ask the controller about genuine missing context, not the user; ordinary editorial choices can be resolved and documented.
