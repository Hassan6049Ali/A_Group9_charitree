# Changes Incorporated — Eligibility Guide, Request Help, Track Support Request

**Member:** Aiman Zahid (26i-3221)

This file records what changed between the paper prototype and the final pages, and why. It keeps two
kinds of change apart so one is never mistaken for the other:

- **Part A:** feedback received and what was decided about it
- **Part B:** changes made while building the pages for other reasons

The feedback itself is summarised in [`../feedback-learnt/README.md`](../feedback-learnt/README.md) and the
raw responses are in [`../feedback-responses/`](../feedback-responses/).

---

## Part A — Feedback and decisions

| Feedback received | Page | Member | Decision | Reason | Change made on website |
|---|---|---|---|---|---|
| Task "Track Support Help" completed. Ease 4, clarity 5, visual 5. Confused by: "Nothing". Change: "Nothing" | Track Support Request | Aiman Zahid (26I-3221) | Keep | The participant finished the task, rated it highly and asked for no change | None |
| Task "Check eligibility" completed. Ease 5, clarity 5, visual 5. Confused by: "Nothing". Change: "Nothing" | Eligibility Guide | Aiman Zahid (26I-3221) | Keep | The participant finished the task, gave top ratings and asked for no change | None |
| One response with unreadable answers (task "Cff", confusion "Ljhkg", change "Fhj c"), ease 2, clarity 3, visual 5 | Not identifiable | Aiman Zahid (26I-3221) | Keep | No reason was written for the low ease score, so there is no specific problem to fix | None |
| No response recorded for this page | Request Help | Aiman Zahid (26I-3221) | Keep | No feedback asked for a change | None |

No feedback asked for a change, so the layout of all three pages follows the prototype.

---

## Part B — Changes made while building (not caused by feedback)

### All three pages

| # | What changed | Why | Where |
|---|---|---|---|
| 1 | Same banner, header, navigation bar and footer as every other page, with the pages grouped under **Get Help** | The group agreed the website must look like one product | page files, `css/styles.css`, `css/support.css` |
| 2 | Data is saved in the browser (`localStorage`) so it survives a reload | Required "State & Memory" feature | `js/main.js` helpers |

### Eligibility Guide (`pages/eligibility-guide.html`, `js/eligibility.js`)

| # | What changed | Why |
|---|---|---|
| 3 | The selected category tab sets the category used by the calculator | Replaces a separate dropdown so the page matches the prototype's tabs |
| 4 | The result shows an aid tier and a recommended amount calculated from income per household member | Required "Logic & Calculation" feature |
| 5 | The result and the checklist progress are restored after a reload, and the matching tab is highlighted | Found while testing: the result came back but the wrong tab stayed highlighted |
| 6 | An "Apply" button opens Request Help with the category already chosen | Connects the two pages into one flow |

### Request Help (`pages/request-help.html`)

| # | What changed | Why |
|---|---|---|
| 7 | CNIC formats itself as `XXXXX-XXXXXXX-X` and every field shows an error message if wrong | Stops mistakes before they reach the Track page, which matches by CNIC |
| 8 | The amount is limited to each category's maximum aid (for example Housing: Rs. 85,000) | Without it anyone could request an impossible sum |
| 9 | A Tracking ID is created, the request is saved, and a "Track Request" button opens the track page | Completes the flow Request Help, then Track |

### Track Support Request (`pages/track-request.html`)

| # | What changed | Why |
|---|---|---|
| 10 | Tracking uses Tracking ID **and** CNIC, with a coral note for bad input | Follows the vertical prototype (initial search, validation error, active request, funds disbursed) |
| 11 | Four-step progress list and a progress bar show where the request is | Shows the state of the request at a glance |
| 12 | "Upload Document" marks the request as disbursed and saves it | Demonstrates the last state of the vertical prototype. It is a simulation: no file is sent anywhere |

---

## How to check these changes

1. `pages/request-help.html`: press Submit empty (four errors), type a 13-digit CNIC (dashes are added),
   enter a very large amount (a "maximum" message appears), then submit a valid request.
2. `pages/eligibility-guide.html`: pick a tab, enter income and household size, press Calculate, reload the page.
3. `pages/track-request.html`: use `CHR-2026-884` with CNIC `61101-4829103-5`, then press Upload Document.
