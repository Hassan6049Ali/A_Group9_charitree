# Charitree — Growing Hope Together

## Theme
Theme #45: Charity and donation drive (Community & Lifestyle)

**Description:** Charitree is a student-built charity and donation website. Visitors explore community causes and make simulated donations, donors review their giving and its impact, and people in need check eligibility, request help and track their support request.

> **Prototype disclaimer:** Campaigns, totals, receipts and tracked requests use sample data. Donations are simulated; no payment-card or bank information is collected and no money is transferred.

## Links
- **GitHub Repository:** https://github.com/Hassan6049Ali/A_Group9_charitree
- **Live Website:** https://hassan6049ali.github.io/A_Group9_charitree/
- **Transparency page:** https://hassan6049ali.github.io/A_Group9_charitree/pages/transparency.html
- **Google Form (User Feedback):** https://docs.google.com/forms/d/e/1FAIpQLSdtLRJvwnjDFes3aB-ZA3lgzhfFkPfiY23yhsYW40Qv0O2WOg/viewform
- **Google Form Responses (Sheet):** https://docs.google.com/spreadsheets/d/1UWUUFeP-vwvz2tdSMFl_dI2sNf4Du_UaKZWao0MLkNI/edit?gid=820132709#gid=820132709

## Pages

| Page | File | Member |
|---|---|---|
| Home | `index.html` | Muhammad Jawad Ahmad (26I-3028) |
| Explore Campaigns | `pages/explore-campaigns.html` | Muhammad Jawad Ahmad (26I-3028) |
| Campaign Details & Donation | `pages/campaign-details.html?id=education` (also `clean-water`, `food-support`) | Muhammad Jawad Ahmad (26I-3028) |
| My Donations | `pages/my-donations.html` | Owais Ahmed (i263263) |
| Donation Receipts | `pages/donation-receipts.html` | Owais Ahmed (i263263) |
| Impact Stories | `pages/impact-stories.html` | Owais Ahmed (i263263) |
| Eligibility Guide | `pages/eligibility-guide.html` | Aiman Zahid (26i-3221) |
| Request Help | `pages/request-help.html` | Aiman Zahid (26i-3221) |
| Track Support Request | `pages/track-request.html` | Aiman Zahid (26i-3221) |
| About Us | `pages/about.html` | Hassan Ali (26I-6049) |
| Transparency Reports | `pages/transparency.html` | Hassan Ali (26I-6049) |
| Contact | `pages/contact.html` | Hassan Ali (26I-6049) |
| Fundraising Events | `pages/events.html` | Nafay Ibrahim Paracha (26I-3044) |
| Start a Fundraiser | `pages/start-fundraiser.html` | Nafay Ibrahim Paracha (26I-3044) |
| Fundraiser Details | `pages/fundraiser-details.html` | Nafay Ibrahim Paracha (26I-3044) |

Every page is reachable from the Home page through the navigation bar. For the Track Support Request demo, try Tracking ID `CHR-2026-884` with CNIC `61101-4829103-5` (75% progress) or `CHR-2026-512` with CNIC `37405-9182736-2` (funds disbursed).

## Feature table

| Feature | Category | Page | Member |
|---|---|---|---|
| Campaigns and impact cards generated from the JavaScript campaign data array | Data & Display | Home, Explore Campaigns | Muhammad Jawad Ahmad (26I-3028) |
| Search by campaign name, category, location and description | Data & Display | Explore Campaigns | Muhammad Jawad Ahmad (26I-3028) |
| Dynamic campaign detail page selected by URL query parameter | Data & Display | Campaign Details & Donation | Muhammad Jawad Ahmad (26I-3028) |
| Donation form with name/email/amount validation and inline error messages | Forms & Input | Campaign Details & Donation | Muhammad Jawad Ahmad (26I-3028) |
| Category filters and campaign sorting | Interaction | Explore Campaigns | Muhammad Jawad Ahmad (26I-3028) |
| Save/unsave campaigns using browser localStorage | State & Memory | Home, Explore Campaigns, Campaign Details & Donation | Muhammad Jawad Ahmad (26I-3028) |
| Recently viewed campaigns remembered across page visits | State & Memory | Explore Campaigns, Campaign Details & Donation | Muhammad Jawad Ahmad (26I-3028) |
| Donation amount presets, one-time/monthly selector, expandable FAQs and mobile menu | Interaction | Home, Explore Campaigns, Campaign Details & Donation | Muhammad Jawad Ahmad (26I-3028) |
| Donation impact preview updates when the amount changes | Logic & Calculation | Campaign Details & Donation | Muhammad Jawad Ahmad (26I-3028) |
| Funding progress percentage calculated from sample raised and goal values | Logic & Calculation | Home, Explore Campaigns, Campaign Details & Donation | Muhammad Jawad Ahmad (26I-3028) |
| Responsive desktop/tablet/mobile layouts, skip link, semantic landmarks, labels, keyboard focus and reduced-motion support | Responsive & Accessible | All three pages | Muhammad Jawad Ahmad (26I-3028) |
| My Donations list built from seed data plus donations made on the site (localStorage), with summary totals such as active monthly pledges | Data & Display | `pages/my-donations.html` | Owais Ahmed (i263263) |
| Search, four sort options (newest, highest, lowest, by campaign) and filters (All, Active, Monthly, One-time) with a clear-filters button and an empty-state message | Interaction | `pages/my-donations.html` | Owais Ahmed (i263263) |
| Pause or resume a monthly pledge, saved in localStorage with a confirmation toast | State & Memory | `pages/my-donations.html` | Owais Ahmed (i263263) |
| Receipt history generated from donation data, with search, sort options and category/frequency filters | Data & Display | `pages/donation-receipts.html` | Owais Ahmed (i263263) |
| Receipt preview opened from a `?receipt=` link, and receipt download as a text file | Interaction | `pages/donation-receipts.html` | Owais Ahmed (i263263) |
| Impact stories rendered from JavaScript data, with live search, category filter chips, reset and empty state | Data & Display | `pages/impact-stories.html` | Owais Ahmed (i263263) |
| Donation impact snippet calculated from the donated amount and campaign | Logic & Calculation | `pages/my-donations.html`, `pages/donation-receipts.html` | Owais Ahmed (i263263) |
| Responsive donor pages with account tab navigation | Responsive & Accessible | `pages/my-donations.html`, `pages/donation-receipts.html`, `pages/impact-stories.html` | Owais Ahmed (i263263) |
| Support program data and checklist items rendered from JavaScript data (`js/support-data.js`) | Data & Display | `pages/eligibility-guide.html` | Aiman Zahid (26i-3221) |
| Tracked request details (name, category, amount, progress) rendered from request data | Data & Display | `pages/track-request.html` | Aiman Zahid (26i-3221) |
| "Check My Eligibility" form with inline validation for income, household size and category | Forms & Input | `pages/eligibility-guide.html` | Aiman Zahid (26i-3221) |
| Request Help form with live CNIC formatting (XXXXX-XXXXXXX-X) and field validation | Forms & Input | `pages/request-help.html` | Aiman Zahid (26i-3221) |
| Tracking ID and CNIC lookup with format and not-found error messages | Forms & Input | `pages/track-request.html` | Aiman Zahid (26i-3221) |
| Saved eligibility result and checklist progress (`localStorage`) | State & Memory | `pages/eligibility-guide.html` | Aiman Zahid (26i-3221) |
| Submitted requests saved with a generated Tracking ID (`localStorage`) | State & Memory | `pages/request-help.html` | Aiman Zahid (26i-3221) |
| Uploaded proof document updates and saves the request status (`localStorage`) | State & Memory | `pages/track-request.html` | Aiman Zahid (26i-3221) |
| Category tabs and collapsible checklist | Interaction | `pages/eligibility-guide.html` | Aiman Zahid (26i-3221) |
| Four-step progress stepper, progress bar and Upload Document button | Interaction | `pages/track-request.html` | Aiman Zahid (26i-3221) |
| Per-capita income calculator that returns an aid tier and recommended cap | Logic & Calculation | `pages/eligibility-guide.html` | Aiman Zahid (26i-3221) |
| Responsive navigation: mobile hamburger menu, dropdowns, skip link and visible focus states | Responsive & Accessible | all three pages | Aiman Zahid (26i-3221) |
| Fund category filter tabs that filter the allocation cards and the disbursement ledger rows | Interaction | `pages/transparency.html` | Hassan Ali (26I-6049) |
| Allocation progress bars and fiscal overview figures for each cause | Data & Display | `pages/transparency.html` | Hassan Ali (26I-6049) |
| Contact form with real-time and submit-time validation, topic selection, required consent and live message character counter | Forms & Input | `pages/contact.html` | Hassan Ali (26I-6049) |
| Mission, impact figures, timeline and team sections with links to Transparency and Contact | Data & Display | `pages/about.html` | Hassan Ali (26I-6049) |
| Responsive layouts, accessible labels and error messages on About, Transparency and Contact | Responsive & Accessible | `pages/about.html`, `pages/transparency.html`, `pages/contact.html` | Hassan Ali (26I-6049) |
| Events list with search, category filters, sorting and pagination | Data & Display | `pages/events.html` | Nafay Ibrahim Paracha (26I-3044) |
| Live countdown to the next event | Logic & Calculation | `pages/events.html` | Nafay Ibrahim Paracha (26I-3044) |
| Start a Fundraiser form in steps, with validation, a story character counter, a cover preview, a days-remaining calculation and a review summary | Forms & Input | `pages/start-fundraiser.html` | Nafay Ibrahim Paracha (26I-3044) |

## Contribution table

| Name | Roll Number | Pages Built | Features Built |
|---|---|---|---|
| Muhammad Jawad Ahmad | 26I-3028 | Home; Explore Campaigns; Campaign Details & Donation | Data-driven campaign display; search/filter/sort; saved and recently viewed campaigns; validated donation simulator; impact calculation; responsive and accessible navigation |
| Owais Ahmed | i263263 | `pages/my-donations.html`, `pages/donation-receipts.html`, `pages/impact-stories.html` | Donation dashboard with search, sort, filters and pausable monthly pledges; receipt history, preview and download; impact stories with search and category filters; impact calculation; responsive donor pages |
| Aiman Zahid | 26i-3221 | `pages/eligibility-guide.html`, `pages/request-help.html`, `pages/track-request.html` | Eligibility calculator and checklist, Request Help form with CNIC validation and Tracking ID, request tracking with progress stepper and document upload, responsive navigation |
| Hassan Ali | 26I-6049 | `pages/about.html`, `pages/transparency.html`, `pages/contact.html` | Mission and impact page; transparency fund filters with allocation progress and ledger; contact form with live validation; responsive pages |
| Nafay Ibrahim Paracha | 26I-3044 | `pages/events.html`, `pages/start-fundraiser.html`, `pages/fundraiser-details.html` | Events search, filters, sorting and live countdown; multi-step fundraiser form with validation and review summary; fundraiser details page |

## Folder structure

```text
index.html                 Home page
pages/                     all other pages
css/                       styles.css (shared site styles), support.css (Aiman), about-pages.css (Hassan), donor-portal.css, donation-receipts.css, impact-stories.css
js/                        app.js, data.js (campaigns); donor-portal.js, donation-receipts.js, impact-stories.js;
                           main.js, support-data.js, eligibility.js (Aiman); about-pages.js (Hassan)
images/                    logo
docs/                      implementation plan, prototype and feedback photos, ai-logs/<roll-number>/
README.md
```

## Run the website

The project uses HTML5, CSS3 and vanilla JavaScript with no build step. Serve the repository root with a local server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. Use a local server instead of opening files with `file://`, so `localStorage` and links behave correctly.

## Image disclosure

The Charitree logo in `images/charitree-logo.jpg` was supplied by the project owner. Its creation tool/source was not provided, so confirm its origin with your group and add the required tool disclosure to the website/report if it was AI-generated. Campaign artwork on the pages is drawn with inline SVG in the site's JavaScript; it is illustrative artwork, not photography.

## Technology

- HTML5 semantic page structure
- CSS3 Flexbox and Grid, responsive breakpoints and reduced-motion styling
- Vanilla JavaScript for data rendering, filtering, localStorage state, validation and donation simulation
- No React, Vue, Angular, jQuery or other JavaScript framework

## Feedback-driven improvements
Based on two prototype feedback responses, the campaign donation panel was moved from the right sidebar to a centered position below the campaign information. The donation limits (minimum Rs. 100 and maximum Rs. 1,000,000) were given stronger visual emphasis beside the amount field. The donation panel and preset amount layout were adjusted for responsive screens. Re-test these changes locally before reporting final QA results.
