# Changes Incorporated — Aiman Zahid (26i-3221)

**Pages covered:** Eligibility Guide, Request Help, Track Support Request

This folder records what was changed on the final website and why. It separates two things so the
record stays honest:

1. **Changes made because of user feedback** (Part A)
2. **Changes made during implementation for other reasons** (Part B)

---

## Part A — Changes made because of user feedback

Two feedback sessions were held on the hand-drawn horizontal and vertical prototypes (see
[`../feedback-learnt/README.md`](../feedback-learnt/README.md)). The prototype was approved as
drawn and no change was requested.

| Feedback received | Page | Member | Decision | Reason | Change made on website |
|---|---|---|---|---|---|
| Prototype approved as drawn; no changes requested | Eligibility Guide | Aiman Zahid (26i-3221) | Keep | The design was approved, so there was nothing to fix | None |
| Prototype approved as drawn; no changes requested | Request Help | Aiman Zahid (26i-3221) | Keep | Same as above | None |
| Prototype approved as drawn; no changes requested | Track Support Request | Aiman Zahid (26i-3221) | Keep | Same as above | None |

Because no feedback asked for a change, the website follows the prototype for these three pages.

---

## Part B — Changes made during implementation (not caused by feedback)

These were decisions taken while building the pages. They are listed here so nobody mistakes them
for feedback-driven changes.

| # | What changed | Where | Why |
|---|---|---|---|
| 1 | The three pages use the same header, navigation bar, footer and styles as every other page of the website | All three pages (`css/support.css` adds only page-specific styles on top of `css/styles.css`) | The group agreed the website must look like one product, not several separate sites |
| 2 | The three pages sit under one **Get Help** dropdown (Request Help, Eligibility Guide, Track Support Request) | Navigation bar on every page | Keeps the navigation short and the same on all 12 pages |
| 3 | Request amount is checked against each category's maximum aid cap | Request Help | A form that only works for valid-looking input is not complete; it must also reject impossible values |
| 4 | CNIC is formatted automatically as `XXXXX-XXXXXXX-X` while typing | Request Help, Track Support Request | Prevents format mistakes and matches the CNIC check on submit |
| 5 | Eligibility result, checklist progress, submitted requests and document uploads are saved in the browser (`localStorage`) | All three pages | Data must survive a page reload and carry across pages |
| 6 | Eligibility tab highlight now matches the saved category after a reload | Eligibility Guide | A bug found while testing persistence: the result was restored but the wrong tab stayed highlighted |
| 7 | Tracking uses Tracking ID **and** CNIC, with a coral error note for bad input | Track Support Request | Follows the vertical prototype (Initial Search, Validation Error, Active Request, Funds Disbursed) |
| 8 | The "Upload Document" step marks a request as disbursed | Track Support Request | Demonstrates the final state of the vertical prototype. It is a simulation: no file is sent anywhere |

---

## How to check these changes

- Prototype photo: `docs/prototype-photos/`
- Pages: `pages/eligibility-guide.html`, `pages/request-help.html`, `pages/track-request.html`
- Page logic: `js/eligibility.js`, the script inside each of the other two pages, and `js/support-data.js`
