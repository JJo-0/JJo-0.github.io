# Communication 002 editorial specification

## Authorization and continuity

The user asked to publish the next installment, one Korean episode at a time, with its customary full English counterpart. The nine-stage / 32-module / 284-learning-unit curriculum remains unchanged. The user also explicitly requested removing the root README's `AI Benchmark 집필 재개` and `Research series plans` blocks (including the GCN link), while preserving the linked planning documents and unrelated repository changes.

Start from main `8a60945184927f44a979daf570af11fe22af00c5`, which includes Communication 001 and subsequent GNN/AI Benchmark work. Publication, pull-request merge, deployment and live verification remain authorized. Do not stop at a draft.

## Source and question

Episode 001 covered Kurose/Ross, *Computer Networking: A Top-Down Approach*, 9e, Chapter 1 V9.0 (June 2025), slides 1-1–1-8. Episode 002 covers **1-9–1-13 inclusive**, without skips. The question is: **From a camera or robot host to its first router, which links and resources does a flow actually use and share?**

Show each of the five original full-frame slide images before its detailed explanation, in order. Explain the roadmap in 1-9, hosts/clients/servers/data centers in 1-10, added access networks and physical media in 1-11, the core overview and interconnected networks in 1-12, and the residential/institutional/mobile access categories plus edge-router question in 1-13. In particular, 9e slide 1-13 does not itself contain bandwidth or shared/dedicated bullets; these are explicitly the author's supplemental analysis.

The next unread position is **1-14**, cable-based access and frequency-division multiplexing. Do not pre-teach that diagram, DSL, Ethernet MAC, TCP congestion control or Wi-Fi scheduling in this installment. The older official §1.2 video is linked from the author's index and must be identified as 8e-based, not a 9e recording; only describe actually verified video metadata/content. No invented timestamps or transcripts.

Original PPTX: https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx

Source SHA-256: `82b5c78c1845c85f714ca8f7973f7252edae00265f75af5a12075d1b87591419`.

## Reader outcomes and depth

Explain these distinctions with concrete cases, assumptions and failure cases, not a glossary alone:

- Hosts are communication endpoints; client/server are application roles, not a device's immutable identity. A server in a large data center can still be at the Internet's edge. Network edge is not a geographic-distance or latency promise, and differs from edge-computing placement.
- An access network may include several links/devices before the first IP router. Ethernet switch, wireless AP, router and a combined home gateway are functions; a box's product name cannot identify each hop. Explain a same-subnet local camera-to-server path under explicit configuration assumptions and a path to an external server, without suggesting all local traffic must cross a WAN or that every on-site server avoids routing.
- Network diagrams are schematic: the mobile, home, enterprise, local/regional ISP, national/global ISP, content-provider and data-center labels do not prescribe a fixed hierarchy or route. Point to the original colored rings and explain the different focus in 1-10, 1-11 and 1-12.
- Distinguish a dedicated switched Ethernet access link from a shared aggregation uplink and from shared wireless airtime. Define what is shared, by which flows, in which direction and over what interval. A nominal PHY rate is not application goodput; a switch fabric or receiver can also limit a real system.
- Explain serial-link bottlenecks versus aggregation, why rates are not added to obtain end-to-end throughput, and why dividing capacity by user count requires a stated sharing model. Link rate, achieved throughput and useful payload rate must use explicit units and comparable layers.
- Work at least three original numerical examples through definition, assumptions, units, intermediate calculation, result and limitation: aggregate demand vs shared link service, a synchronized burst under otherwise sustainable average demand, and an idealized wireless airtime comparison. Treat these as authored teaching models, not source experiments, measured results or real-time guarantees. Average feasibility is not a delay/deadline guarantee. Use independently checked arithmetic.
- Include a bounded observation exercise that lets the reader mark sender, receiver, route boundary and shared resource without requiring privileged network reconfiguration. Distinguish evidence from an IP route display, switch/AP wiring, and an actual end-to-end measurement; do not present traceroute as proof of all layer-2 devices.
- End with worked self-check questions and a specific next question at 1-14. Recap 001 only briefly with its actual published link, and use future subjects as signposts rather than duplicated chapters.

The five source slides contain a compact overview; expand through original reasoning, examples and independently sourced clarifications. Length follows explanatory completeness. Avoid artificially inflated repetition. The English counterpart must translate all reasoning, assumptions, examples, equations, exercises, source links and original-image descriptions.

## Integration and verification

Slug: `communication-002-network-edge-and-access`. Series id `communication`, order `2`, category `software-engineering-cs`, subcategory `computer-networks`, type `study-note`, Korean and English languages, published metadata, Asia/Seoul time zone, no CTA/comments. Preserve the existing nine-stage map and add order 2 to stage 1 only. Public links must resolve only to published installments.

Use the existing CommunicationSlide layout with a backward-compatible episode asset-path input and per-episode eager first image. Existing 001 calls must keep their original paths and behavior. Source images are immutable static exports, 1920×1080, with some font substitution; keep original slide numbers, edition, source URL and copyright. Attribute using the authors' explicit web-posting terms; do not claim CC licensing, pixel-identical rendering or an official PDF.

Update the English manifest with real file hashes and a sourceCommit that exists on GitHub and contains the exact final Korean file. Controller supplies the remote source snapshot before final provenance verification; a local-only SHA cannot be the released sourceCommit.

Update the communication continuation ledger, source audit and release evidence accurately. Episode 001 was published through PR #249; 002 progresses through draft, checks, review, merge, deployment and live verification only when observed. Root README removal is exact and leaves AI Benchmark/GCN design documents intact.

Required validation: source/image completeness; independent arithmetic; Korean/English parity; original asset decoding; rendered equations; language pair, Previous/Next and Writing catalog membership; 390px and 1440px layouts with no page overflow; meaningful repository contracts/build and existing CI; reviewed merge and observed public URLs. Reuse existing browser audit infrastructure rather than adding an unrelated workflow/dependency or retrying a blocked local Chromium download.
