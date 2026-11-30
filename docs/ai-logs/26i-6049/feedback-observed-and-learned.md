# Feedback Observed & Learned - 26I-6049 (Hassan Ali)

## 1. Feedback Observed & Changes Incorporated
- **Navigation & Page Flow Clarity:** During prototype review, users noted that switching between the main landing page (index.html) and inner pages (about.html, transparency.html, contact.html) needed consistent header/footer links.
  - *Change Incorporated:* Standardized the shared semantic navigation bar and footer across all pages with active-state indicators and working relative paths.
- **Visual Hierarchy & Contrast Readability:** Testers observed that campaign cards, financial breakdowns, and call-to-action buttons needed stronger visual distinction.
  - *Change Incorporated:* Applied a unified :root CSS design system (css/style.css) pairing Deep Teal (#1A535C) headers with Soft Sage (#4ECDC4) accents, Warm Coral (#FF6B6B) CTAs, and high-contrast dark charcoal typography (#1B262C) on crisp white cards (#FFFFFF).
- **Interactive Transparency Filtering & Form Validation:** Users requested faster ways to inspect fund allocation categories on transparency.html and clearer validation feedback on contact.html.
  - *Change Incorporated:* Implemented interactive category filter tabs in js/main.js to dynamically filter transparency records and added client-side form validation with instant inline status messages on the contact form.
- **Mobile Responsiveness:** Testers pointed out that multi-column layouts and top navigation links needed cleaner stacking on smartphone screens.
  - *Change Incorporated:* Built a responsive mobile hamburger menu toggle in js/main.js and added CSS media queries so cards, grids, and forms adapt smoothly across desktop, tablet, and mobile viewports.

## 2. Feedback Learned
- Early user testing prevented late rework by catching navigation and readability bottlenecks before final integration.
- Consistent visual design, transparent fund breakdowns, and responsive forms directly build user trust in a charity platform.
- Defining shared CSS custom properties (--color-teal, --color-sage, --color-coral, --color-off-white) made team collaboration across separate pages seamless.
- Small interactive JavaScript enhancements (live category filtering and instant form validation) significantly improve usability and reduce user confusion.
