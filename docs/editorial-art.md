# CAF editorial art system

Owner: Andrew Ciccarelli / CAF editorial. Original November 25, 2026 covers superseded by the founder's December 18 request to remove the yellow paper treatment and use a dark publication palette. Six replacement photo illustrations generated using the built-in image generation tool. They are fictional, generic settings and do not depict an actual event, named facility, or real patient. The public hero caption identifies AI generation and the conceptual nature of the image. Headlines remain live HTML, never embedded in art.

## Design and delivery

Use restrained slate, charcoal, neutral cool gray and muted teal. Prefer realistic documentary-style photo illustrations with a clear subject, credible proportions, natural light and no branding, readable text, sensationalism or artificial yellow cast. Existing article language, factual charts, sources and routes are unchanged. Dark reading surfaces use semantic colors; complex decision worksheets retain their tested light surfaces and print treatment.

Canonical registry: `src/data/editorialCovers.ts`. Shared delivery: `EditorialCover.tsx`. Card alt remains empty where the enclosing link already describes the story; hero alt describes the actual image. No factual chart is substituted with art.

The six complete responsive sets retain 480, 960 and 1440px WebP variants at 3:2, intrinsic size and lazy loading except lead/article heroes. 1200×630 JPEG previews use a subject-safe crop, checked for the subject. The 24 delivered files total 1,529,365 bytes versus 1,477,537 bytes for the previous assets (+3.5%); the largest WebP is below 160KB. No new images load on the homepage; the original layout and data figure remain.

## Prompt set and provenance (2026-12-18)

Common prompt: original horizontal 3:2, serious independent healthcare economics photo illustration; natural documentary photography, realistic proportions, neutral cool gray, slate, deep navy and muted teal, believable natural lighting, central crop-safe composition; anonymous/fictional setting and no logos, text, branding, watermark, gradients, yellow/beige cast, cartoon art, or surreal elements.

| Asset | Final scene prompt | Selected generation |
|---|---|---|
| shock-absorber | Wide hospital emergency corridor with empty transport stretchers and a distant staff silhouette; operational pressure without distress. | exec-2c4d64ba-2a53-4de4-9881-17c026a5942a.png |
| family-care | Home caregiver organizing a medication organizer beside discharge paperwork and water. | exec-d52e8e16-4dd8-4a89-a1e6-a080812e8268.png |
| tylenol | One round white pharmaceutical medicine tablet (not an electronic tablet) on a slate-blue countertop with out-of-focus medical bill and hospital background. | exec-0103538d-b3bf-49b4-8856-6ecfc72bd343.png |
| nonprofit | Anonymous modern hospital glass and concrete exterior, subdued reflection, no identifiable signage. | exec-cf57a599-97b1-408c-bd20-c3b1d14db474.png |
| length-of-stay | Single unoccupied hospital bed and a round wall clock; time and capacity. | exec-6eded22c-76e4-4f3f-8e13-50dd71e90a95.png |
| rehab | Modern rehabilitation therapy room with parallel walking bars, wheelchair and empty treatment space. | exec-01702bf9-346a-4348-a94c-4f01cbc0b1ea.png |

Discarded first medicine image mistakenly depicted a tablet computer; do not publish it. Derivatives (tracked assets) are in `public/images/editorial/{name}-{480,960,1440}.webp` and `{name}-og.jpg`. Previous artwork and prompts remain recoverable via Git history.

## Maintenance and measurement

Add a cover only when it supports a real story. Keep provenance, alt, disclosure and derivatives together. Test image load, canonical/schema/OG parity, responsive reflow, contrast and article-to-tool handoffs before release. Reassess if images fail, rendering cost rises or readers misunderstand the imagery; evaluate settled audience behavior instead of treating design as proof of traffic or conversion.
