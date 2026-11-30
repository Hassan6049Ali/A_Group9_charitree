# Changes Incorporated — Request Help page

**Member:** Aiman Zahid (26i-3221)
**Page:** `pages/request-help.html` (the "Get Help" page where a person asks Charitree for support)

This file records what changed between the paper prototype and the final page, and why. It keeps two
kinds of change apart so nobody mistakes one for the other:

- **Part A:** changes made because of user feedback
- **Part B:** changes made while building the page for other reasons

---

## What the page is for

A person who needs support fills in **Full Name**, **CNIC**, **Category** (Medical, Education,
Food Aid, Housing or Clean Water) and **Amount Needed**, then presses **Submit Support Request**.
They receive a Tracking ID (for example `CHR-2026-104`) that they use on the Track Support Request page.

The paper prototype showed this as a desktop screen and a mobile screen with the same four fields and
one button. The final page keeps exactly that structure.

---

## Part A — Changes made because of user feedback

Two feedback sessions were held on the prototype (see
[`../feedback-learnt/README.md`](../feedback-learnt/README.md)). The prototype was approved as drawn
and no change was requested.

| Feedback received | Page | Member | Decision | Reason | Change made on website |
|---|---|---|---|---|---|
| Prototype approved as drawn; no changes requested | Request Help | Aiman Zahid (26i-3221) | Keep | The design was approved, so there was nothing to fix | None |

Because no feedback asked for a change, the four fields, their order and the single submit button
follow the prototype exactly.

---

## Part B — Changes made while building (not caused by feedback)

| # | What was added or changed | Why | Where in the code |
|---|---|---|---|
| 1 | The page uses the same banner, header, navigation bar and footer as every other page, under the **Get Help** menu | The group agreed the website must feel like one product | `pages/request-help.html` (header and footer), `css/styles.css` |
| 2 | **CNIC formats itself** as `XXXXX-XXXXXXX-X` while typing and is checked again on submit | Stops format mistakes before they reach the Track page, which matches requests by CNIC | `input` listener in the script of `request-help.html` |
| 3 | **Every field is validated** with a message under the field: name of at least 3 letters, a full CNIC, a chosen category, an amount above 0 | A form should say what is wrong instead of failing silently | `setError` and the submit handler |
| 4 | **The amount is limited to the category's maximum aid** (for example Housing: Rs. 85,000) | Without it anyone could request an impossible sum such as Rs. 999,999 | `amountError` function, caps come from `js/support-data.js` |
| 5 | **A Tracking ID is created and the request is saved** in the browser (`localStorage`, key `charitree_support_requests`) | The Track Support Request page can then find it, even after a reload | submit handler |
| 6 | **The category can be pre-selected** from the Eligibility Guide (`request-help.html?category=Housing`) | Connects the two pages: after checking eligibility the person does not choose the category again | `URLSearchParams` at the top of the script |
| 7 | After submitting, a green box shows the Tracking ID and a **Track Request** button that opens the track page with the ID filled in | Completes the flow Request Help, then Track | `request-result` box |
| 8 | On a phone the form stays one column with full-width fields and button | The prototype includes a mobile view of this page | `css/support.css`, `css/styles.css` |

---

## How to check these changes

1. Open `pages/request-help.html`. Press **Submit** with nothing filled in: four error messages appear.
2. Type a CNIC as 13 digits: dashes are added. Choose Housing and enter 999999: a "maximum" message appears.
3. Enter a valid request (for example Rs. 30,000). A Tracking ID appears. Press **Track Request**.
4. Open `pages/eligibility-guide.html`, calculate a result and press the "Apply" button: this page opens
   with the category already chosen.
