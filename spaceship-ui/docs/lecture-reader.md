# Continuous Lecture Reader

Selected design 04 on desktop and mobile. Default native document-scroll lecture mode. A source title and image with full caption remain pinned within their own section until the next section arrives. No snap, nested explanation scroller, forced progression, cloning or scroll listener.

## Eligibility

An h2–h4 must immediately precede a primary static CommunicationSlide, LectureSlide, SegmentationLectureSlide or BenchmarkLecturePage. Robot learning's existing heading plugin provides titles. Self-improving AI and GNN LearningFigure elements additionally require the matching lecture-family path, source PDF/page and primary asset naming convention (not a labelled supplement). Unmatched sections, videos, expandable PDF embeds, paper figures, NEWS and title/image-only sections remain normal. Future series with a different slide component should extend the explicit classifier and tests.

The final rehype pass wraps only original AST node references. Heading IDs, image URLs, lazy hints, original links, source credits, equations, text and order remain unchanged. Normal mode uses display: contents and no image cap. Without JS the original flow is readable. Lecture mode contains the full image and enables sticky only when at least 160px and 40% of usable viewport remain for explanation. Mobile titles and captions are compact without truncation. A measured per-panel image cap accounts for the full caption; if even a 104px image would leave insufficient space, the panel is not pinned. Short screens fall back. Aa contains the page-local switch; new visits default to lecture mode. No new reading-data storage. Existing preferences and study clock remain independent.

## Validation

AST unit tests are included in performance:check; browser audit is part of the reading-preferences smoke phase. Cases cover six lecture families, both languages, 320/390/1440px, sticky/release, same-document heading navigation, normal/lecture invariants, source decode, short screens, NEWS/home exclusion and comparative script/layout timings. Timings are diagnostic, not a guarantee. Existing robot audit follows the first explanation sibling of the panel. Run full CI and review actual devices before merging. No ad-account changes.

The release branch integrates reader changes from PR #260 and preserves both sets of tests. Full combined CI is required before merge. Existing content-visibility remains for normal/supplementary content; only primary slide figures and images use real layout in lecture mode. Image loading attributes and assets are unchanged.
