# Portfolio design rules

These rules apply to all future visual work on this portfolio. Preserve the existing content, routes, navigation, project filtering and expansion, resume links, email copy interaction, and accessibility behavior unless the user explicitly asks to change them.

## Visual direction

- Build an editorial, personal portfolio with clear typographic hierarchy, deliberate whitespace, asymmetrical composition, and hairline rules.
- Prefer open layouts and aligned content over repeated cards or boxed sections. Use a one-pixel divider to establish structure where needed.
- Pair a distinctive display face with a calm, highly readable body face and monospace metadata. Proposed pairing: **DM Serif Display** for display headings, **Inter** for body text, and **IBM Plex Mono** for labels and metadata. Keep typography expressive but restrained.
- Use this neutral palette with one accent, **rust**:
  - Paper: `#F4F1EA`
  - Main ink: `#202321`
  - Secondary ink: `#5D625D`
  - Hairline: `#C9C7BF`
  - Accent rust: `#B34B32`
  - White: `#FFFEFA`
- Keep the accent to small, intentional emphasis and interactive states. Do not introduce additional saturated accent colors.
- Make layouts responsive with deliberate desktop and mobile art direction, not only scaled-down desktop columns.

## Section structure

- **Navigation:** a quiet editorial masthead with the existing section links and resume link; keep the mobile menu and all current navigation behavior.
- **Hero:** an asymmetrical two-column introduction with a large name, concise role and introduction, existing calls to action, and the portrait treated as an editorial image rather than a rotated framed card. Preserve all supplied biography and education content.
- **Projects:** present Storm as the lead case study with a clean copy-and-image split and strong alignment. Follow it with a text-first project index using restrained typographic dividers instead of thumbnail images or decorative placeholder artwork. Retain all projects, category filters, project links, and show-more/show-less behavior.
- **Skills:** show the existing four skill groups as a compact typographic index with aligned labels and thin rules, rather than four equal feature cards.
- **Contact:** use an open asymmetrical closing layout with the existing email, copy action, social links, and footer.
- Keep existing wording and content intact; visual redesign must not remove or silently rewrite information.

## Strict constraints

- Never use purple, violet, or indigo gradients, or glowing blobs/orbs.
- Do not repeat decorative arrows or arrow icons on links, buttons, or cards. Use them only when they communicate an actual action or destination.
- Do not use generic three-card feature grids, pill badges above each section heading, pulsing status dots, or emoji as interface icons.
- Avoid heavy drop shadows, rounded card-heavy layouts, repeated symmetrical section templates, and decorative UI chrome that does not explain the work.
- Do not add extra accent colors or use gradients as a substitute for considered composition.

## Motion standards

- Keep motion editorial, brief, and subordinate to the content. Use weighted easing such as `cubic-bezier(0.22, 1, 0.36, 1)` or `cubic-bezier(0.16, 1, 0.3, 1)`; avoid bounce, elastic, and typewriter effects.
- Animate only `transform`, `opacity`, and `clip-path`. Avoid layout-affecting animation and keep native scrolling intact; do not add scroll-jacking or long preloaders.
- Respect `prefers-reduced-motion` in CSS and JavaScript. Reduced-motion settings must disable entrance, hover, parallax, and scroll-progress motion.
- Use short masked line reveals for display type and scale-based hairline reveals where they suit the composition.
- Keep the project index text-first. Use focus, sibling dimming, and underline motion for row emphasis; do not add floating project thumbnails or placeholder artwork.
- The Storm dashboard may use a restrained clip-path reveal and small transform-only parallax. Keep the existing portfolio palette and type pairing unchanged.
- Prefer existing Framer Motion and CSS over adding animation dependencies. Keep pointer-following controls subtle, keyboard-accessible, and inactive for reduced-motion users.
