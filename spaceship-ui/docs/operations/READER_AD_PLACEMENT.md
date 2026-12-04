# Reader ad placement (2026-12-03)

The existing site manually renders an ad after `#main-content` only if an ad slot is configured. Auto ads are separately controlled in the AdSense publisher console. Do not hide, cover, remove, or intercept already-served ad elements using CSS or JavaScript.

Publisher action (not performed by this PR): Ads → Sites → jjo-0.github.io → Edit → Overlay formats → disable Anchor, Vignette and Side rail ads. Under Intent-driven formats, disable ad intents that insert links/anchors/chips in prose. In-page formats: keep placements outside the article, use Excluded areas to select header, article body and sidebar in the preview. If the preview cannot enforce this reliably, exclude /posts/ and /en/posts/ using page exclusions; manual footer slot can be retained if configured. Check both languages and mobile/desktop after Apply to site.

Official references:
- https://support.google.com/adsense/answer/9305577
- https://support.google.com/adsense/answer/12626543

Remaining: publisher must save settings and verify live ad placement (including client-side route navigation). Source changes do not prove account-side changes.
