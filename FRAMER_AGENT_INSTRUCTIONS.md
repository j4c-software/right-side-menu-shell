# Framer Agent handoff: Proxima right-side menu shell

## Objective

Reproduce the supplied page in Framer with exact visual and behavioral fidelity, especially the coordinated right-side menu motion.

This is not a conventional overlay menu. When the menu opens, the page, fixed right rail, and off-canvas panel move as one system. Preserving that relationship is the primary acceptance criterion.

## Sources of truth

Use these references in this order:

1. **Live interaction reference:** [right-side-menu.wind-saturday.workers.dev](https://right-side-menu.wind-saturday.workers.dev/)
2. **Reference screenshots:** the five images embedded below
3. **Public source repository:** [j4c-software/right-side-menu-shell](https://github.com/j4c-software/right-side-menu-shell)
4. **Exact implementation files:**
   - [Page behavior and markup](https://github.com/j4c-software/right-side-menu-shell/blob/main/app/page.tsx)
   - [Visual styling and animation values](https://github.com/j4c-software/right-side-menu-shell/blob/main/app/globals.css)
   - [Fonts and page metadata](https://github.com/j4c-software/right-side-menu-shell/blob/main/app/layout.tsx)
   - [Original logo asset](https://raw.githubusercontent.com/j4c-software/right-side-menu-shell/main/public/brand/proxima-circle-color-fill.png)

The repository is public, so no GitHub credentials are required. Repository access is useful for reading exact values and translating the React/CSS behavior into a Framer Code Component. Do not iframe or embed the existing site as the final result; rebuild it as a native Framer page with coded motion where needed.

## Reference screenshots

### Desktop, menu closed — 1440 × 1000

![Desktop closed state](docs/framer-reference/desktop-closed.png)

### Desktop, menu open — 1440 × 1000

Notice that the page is translated left and clipped by the viewport. It is not compressed or responsively reflowed. The vertical rail ends at the left edge of the opened menu panel.

![Desktop open state](docs/framer-reference/desktop-open.png)

### Desktop, scrolled to Section 3

This state demonstrates the scroll-aware bottom rail label and the hidden upper-left logo.

![Desktop scrolled state](docs/framer-reference/desktop-scrolled-section-3.png)

### Mobile, menu closed — 390 × 844

![Mobile closed state](docs/framer-reference/mobile-closed.png)

### Mobile, menu open — 390 × 844

![Mobile open state](docs/framer-reference/mobile-open.png)

The live URL remains the best reference for timing and movement. Screenshots establish the visual endpoints; they do not replace observing the animation. If another attachment is allowed, add a 3–5 second screen recording showing one complete open-and-close cycle.

## Recommended Framer architecture

Use a hybrid implementation:

- Build page content, text, images, backgrounds, and responsive sections as native Framer layers.
- Implement the coordinated menu shell as a React Code Component named `SlidingRailShell`, using Motion for React.
- Give the code component a component-instance/content slot so native Framer content remains editable.
- Keep all menu state and transforms under one controller. Avoid independent canvas interactions that can drift out of sync.
- Expose useful controls for the panel width, rail width, menu labels, colors, logo, section labels, and transition timing.

Suggested structure:

```text
SlidingRailShell — coded motion controller
├── PageContent slot — native Framer component
├── Left logo
├── RightRail
│   ├── MenuToggle
│   ├── VerticalBrandLabel
│   └── ActiveSectionLabel
├── TransparentBackdrop
└── MenuPanel
```

If a content slot is not practical, implement the complete shell as one Code Component but expose editable text, links, colors, logo, and section definitions through Framer Property Controls.

## Paste-ready prompt for the Framer Agent

```text
Reproduce the Proxima right-side menu reference exactly in Framer.

AUTHORITATIVE REFERENCES

Live page:
https://right-side-menu.wind-saturday.workers.dev/

Public source repository:
https://github.com/j4c-software/right-side-menu-shell

Exact behavior and markup:
https://github.com/j4c-software/right-side-menu-shell/blob/main/app/page.tsx

Exact styling and animation constants:
https://github.com/j4c-software/right-side-menu-shell/blob/main/app/globals.css

Logo asset:
https://raw.githubusercontent.com/j4c-software/right-side-menu-shell/main/public/brand/proxima-circle-color-fill.png

Also use the attached desktop and mobile closed/open screenshots. Observe the
live page before building so you understand the page slide, rail movement,
panel timing, logo behavior, and scroll-aware section label.

PRIMARY REQUIREMENT

This is not a normal overlay menu. Opening the menu must synchronously:

1. Translate the entire page content left by exactly the menu-panel width.
2. Translate the fixed right rail left by exactly the same distance.
3. Bring the menu panel in from outside the right edge.
4. Keep the page at its original width; do not compress or reflow it.
5. Clip the translated page at the viewport edge, as shown in the screenshots.

BUILD APPROACH

1. Build the page content and sections as native responsive Framer layers.
2. Create a React Code Component named SlidingRailShell that wraps the native
   page content as a component-instance/content slot.
3. Let the code component own the open/closed state and coordinate the page,
   right rail, menu panel, backdrop, menu glyph, scroll lock, logo visibility,
   and active section label.
4. Use Motion for React for transform animation.
5. Expose content and common visual values through Property Controls.

CLOSED STATE

- Small-screen rail width: 48px.
- Desktop rail width at 900px and above: 50.4px.
- The page content reserves space for the rail.
- The right rail is fixed from top to bottom at the viewport's right edge.
- The rail contains:
  - a plus-shaped menu button at the top;
  - “PROXIMA SAN FRANCISCO” vertically;
  - the active section label vertically near the bottom.
- The menu panel starts fully outside the viewport on the right.

OPEN STATE — CRITICAL

- Small-screen menu width: min(192px, viewport width minus 8px).
- Desktop menu width at 900px and above: min(204px, viewport width minus 32px).
- Translate the page content left by exactly the menu width.
- Translate the right rail left by exactly the menu width.
- Animate the panel from translateX(100%) to translateX(0).
- Fade the panel from opacity 0 to 1.
- Do not resize, scale, squeeze, or reflow the page.
- The rail must finish precisely at the opened panel's left edge.
- The page, rail, and panel must begin and finish together.
- Use 500ms cubic-bezier(0.79, 0.14, 0.15, 0.86).
- Add a transparent full-viewport backdrop that closes the menu.
- Disable body scrolling while the menu is open.

MENU GLYPH

- Closed: two centered lines form a plus.
- Open: rotate the two lines into an ×.
- Use 420ms cubic-bezier(0.22, 1, 0.36, 1).
- Maintain a usable touch target and accessible open/close labels.

SCROLL BEHAVIOR

- Create 10 sections, each at least 100vh high.
- Use Section 1 through Section 10 as the rail labels.
- The visible section is determined at a viewfinder 36% down the viewport.
- Update the rail's lower label when a section crosses that viewfinder.
- Throttle scroll work with requestAnimationFrame.
- Menu links smoothly scroll to the corresponding sections.
- Restore body scrolling before starting link navigation.
- The navigation labels are Home, Coaching, The Proxima Way, Stories, About,
  and Support / Give.
- Include the “Start a conversation” button linking to Section 2.

LEFT LOGO

- Use the supplied Proxima circle asset.
- Keep it fixed near the upper-left corner initially.
- Hide it when the hero surface reaches the bottom of the logo.
- Hide with opacity 0 and an upward translate beyond the logo's own height.
- Movement: 880ms cubic-bezier(0.22, 1, 0.36, 1).
- Opacity: 580ms ease.

ACCESSIBILITY

- Escape closes the menu and returns focus to the menu toggle.
- Clicking the transparent backdrop closes the menu.
- Use aria-expanded, aria-controls, aria-current, and descriptive labels.
- Announce the current section label politely.
- Respect prefers-reduced-motion by removing movement animation or reducing
  transition durations to effectively zero.
- Preserve keyboard navigation and visible focus indication.

VISUAL SYSTEM

- Heading font: Cormorant Garamond, weights 500–700.
- Body font: Source Sans 3, weights 400–700.
- Dark text: #182026.
- Ocean: #184957.
- Vertical brand label: #05718d.
- Gold accent: #c79b38.
- Page background: #f6f0e6.
- Surface: #fffdf8.
- Rail background: rgba(255, 253, 248, 0.88) with 10px backdrop blur.
- Panel background: rgba(255, 253, 248, 0.98).
- Use the warm cream background with subtle gold and blue-green radial glows.
- Hero surface: warm white, very light border, large rounded corners, and a
  restrained soft shadow.
- Preserve the exact hierarchy and spacing visible in the screenshots.

WORK IN PHASES

Phase 1: Reproduce the desktop closed state and first section.
Phase 2: Build and validate the coordinated desktop menu motion.
Phase 3: Add scrolling, section-label updates, logo hiding, and link navigation.
Phase 4: Reproduce and validate the 390px mobile closed/open states.
Phase 5: Test accessibility and reduced-motion behavior.

Do not redesign the page, introduce different content, use a standard Framer
overlay in place of the coordinated shell, or stop after matching only the
static appearance.
```

## Acceptance tests

Validate in Framer Preview and on the published Framer site.

### Desktop — 1440 × 1000

- Closed state matches `desktop-closed.png`.
- Opening the menu shifts the page and rail left by the exact panel width.
- Open state matches `desktop-open.png`.
- The hero does not shrink or reflow; its left edge is clipped.
- The rail aligns exactly with the panel's left edge.
- The panel is approximately 204px wide.

### Mobile — 390 × 844

- Closed state matches `mobile-closed.png`.
- Open state matches `mobile-open.png`.
- The page remains full-width and is translated left rather than compressed.
- The panel is 192px wide unless the viewport constraint makes it smaller.
- There is no accidental horizontal scrolling.

### Motion and interaction

- The page, rail, and panel complete their movement in 500ms with the specified easing.
- The plus-to-× transition is coordinated and uses the specified easing.
- Backdrop click and Escape both close the menu.
- Focus returns to the toggle after Escape.
- Opening the menu locks background scroll.
- A menu selection closes the menu and smoothly navigates to the section.

### Scroll behavior

- The bottom rail label changes for all 10 sections.
- At Section 3 it matches `desktop-scrolled-section-3.png`.
- The upper-left logo hides at the hero threshold and returns when scrolling back.

### Reduced motion

- With reduced motion enabled, the interface remains functional without substantial transform animation.

## Useful Framer guidance

- [How to use Framer Agents](https://www.framer.com/help/articles/how-to-use-agents/)
- [Framer Code Components](https://www.framer.com/developers/components-introduction)
- [Animations and effects in Framer](https://www.framer.com/help/articles/how-animations-and-effects-work-in-framer/)

Framer recommends supplying both screenshots and a live URL when recreating an interaction. It also recommends working section by section and refining selected sections with the context tool.
