# Charitree Frontend — Project Plan & Architecture

## 1. Folder Structure

```text
A_Group9_charitree/
├── index.html                  # Root entry page redirecting cleanly to pages/events.html
├── css/
│   └── styles.css              # Shared light-theme stylesheet, components, and responsive drawer rules
├── js/
│   ├── nav.js                  # Shared desktop dropdowns, mobile menu drawer, and toast helper
│   ├── events.js               # Page 1 logic: search, sort, category pills, countdown, pagination, localStorage merge
│   └── start-fundraiser.js     # Page 2 logic: 3-step wizard, validation, daily target, draft & publish persistence
├── pages/
│   ├── events.html             # Page 1: Fundraising Events
│   ├── start-fundraiser.html   # Page 2: Start a Fundraiser
│   └── fundraiser-details.html # Starter Page 3: Campaign / Fundraiser Details (prevents 404s)
├── assets/
│   └── images/                 # SVG event & fallback fundraiser cover artwork
├── prototypes/                 # Light-mode desktop, mobile, and flow prototypes
└── docs/
    └── project-plan.md         # This project architecture & handoff document
```

## 2. Implemented Features

### Page 1 — Fundraising Events (`pages/events.html`, `js/events.js`)
- **Live Search & Sort:** Instant search across title, location, category, and story; sort options (`Soonest`, `Most Funded`, `Highest Goal`, `Newest`).
- **Next Event Countdown:** Live ticking countdown (`Xd XXh XXm`) calculated from the soonest upcoming event date.
- **Category Filter Pills:** `All`, `Charity Walk`, `Gala Dinner`, `Bake Sale`, and `Online` (horizontally scrollable on mobile).
- **Event Cards & Pagination:** 15 built-in sample events (6 cards per page, Row 1 & Row 2) plus any newly published fundraisers from `localStorage`, with `< 1 2 3 >` pagination and an empty-state reset view when no events match.

### Page 2 — Start a Fundraiser (`pages/start-fundraiser.html`, `js/start-fundraiser.js`)
- **3-Step Wizard (`Basics` → `Goal` → `Review`):** Supports `← Back` navigation and clicking completed steps without losing form inputs.
- **Step 1 Validation:** Fundraiser Title (min 3 chars), Category selection, Story with live `0 / 500` character counter, and JPG/PNG Cover Image upload preview with default fallback (`assets/images/default-cover.svg`). `Next →` stays disabled until Basics are valid.
- **Step 2 Validation:** Goal minimum `Rs 5,000` (`"Minimum goal is Rs 5,000"`) and strictly future End Date (`"Choose a future date"`). `Review →` stays locked until both fields are valid.
- **Step 3 Review & Publish:** Calculates remaining days and daily fundraising target (`Rs X / day`). Publishing generates a sequential ID starting at `FR-2026-014`, displays `"Fundraiser is live!"`, and links to `fundraiser-details.html?id=...` and `events.html`.
- **Draft Persistence:** Saves automatically on step changes/input and manually via `Save Draft`, restoring across page reloads and showing a `"Draft saved"` toast notification.

### Shared Navigation & Starter Page 3
- **Responsive Header & Footer (`js/nav.js`, `css/styles.css`):** Deep teal header/footer with desktop dropdown menus (`Campaigns`, `Get Help`, `My Account`, `About`), mobile hamburger drawer matching `mobileview1_light.png`, and compact mobile footer links (`About | Reports | Contact`).
- **Starter Page 3 (`pages/fundraiser-details.html`):** Displays the featured `"Run for Education"` campaign or any selected event/published fundraiser by `?id=`, with `Story` / `Updates` / `Donors` tabs and minimum `Rs 100` donation validation.

## 3. `localStorage` Keys

| Key | Purpose | Format |
| :--- | :--- | :--- |
| `charitree_fundraiser_draft` | Stores in-progress Step 1–3 form data, cover preview data URL, active step, and `savedAt` timestamp. Cleared on publish or manual reset. | JSON Object |
| `charitree_published_fundraisers` | Stores newly published fundraisers created via Page 2 so they appear on Page 1 (`events.html`) and resolve on Page 3 (`fundraiser-details.html?id=...`). | JSON Array of Objects |

## 4. Next Steps for the Group
1. **Page 3 Owner:** Move inline script from `pages/fundraiser-details.html` into `js/fundraiser-details.js`, wire persistent donor lists/updates in `localStorage`, and expand campaign sharing/bookmarking.
2. **Additional Pages:** Add `pages/login.html`, `pages/about.html`, and `pages/transparency.html` and replace header/footer toast placeholders with real page links.
3. **Backend Integration (Phase 2):** Replace `BASE_EVENTS` and `localStorage` persistence with REST API endpoints (`GET /api/events`, `POST /api/fundraisers`, `POST /api/donations`).
