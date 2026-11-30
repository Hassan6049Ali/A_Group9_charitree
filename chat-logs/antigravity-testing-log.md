# Charitree --- Antigravity Activity Log

**Project:** Charitree --- Growing Hope Together\
**Contributor:** Muhammad Jawad Ahmad (26I-3028)

> This is a concise activity log, not a verbatim export of the complete
> Antigravity conversation. It records the prompts and outcomes
> available from the project work. Add a genuine exported transcript or
> screenshots only if required by the course instructions.

## Entry 1 --- Read-only repository inspection

**Task:** Inspect the existing repository and identify its structure,
assigned pages, shared CSS/JavaScript, launch instructions, features and
missing references.

**Restrictions:** Do not modify, create, rename or delete project files.

**Reported outcome:** - `index.html` identified as Home. -
`pages/explore-campaigns.html` identified as Explore Campaigns. -
`pages/campaign-details.html` identified as Campaign Details &
Donation. - Shared files identified: `css/styles.css`, `js/data.js` and
`js/app.js`. - No broken file paths or missing assets were reported. -
`TEST_CHECKLIST.md` was reported unchecked and the centered donation
panel still needed browser re-testing. - `chat-logs/` was empty at the
time of inspection.

**File changes:** None reported.

## Entry 2 --- Automated browser testing

**Task:** Run browser-based tests against the locally served website
without modifying source files.

**Environment reported:** Local Python HTTP server (`http.server`) and
headless Google Chrome using Chrome DevTools Protocol (CDP).

**Coverage:** Home page loading, navigation, featured campaigns and
save/unsave; Explore search, category filters, sorting, clear filters
and detail links; campaign details, centered donation panel, preset
amounts, impact preview, donation validation and demo confirmation;
desktop/mobile layout and mobile navigation; console errors, links,
images and network loading.

**Reported result:** 20 tests passed, 0 failed, 0 console errors or
uncaught JavaScript exceptions.

**Limitations:** No screenshots were created during the headless run;
physical mobile devices and other browsers were not tested; teammates'
pages were not available for integration testing.

## Entry 3 --- Screenshot evidence collection

The user subsequently reported that screenshot collection was completed
in Antigravity.

**Evidence location:** Verify that genuine screenshot files are present
in `docs/evidence/` and add the actual filenames here if maintaining a
detailed record.

**Verification note:** This log does not independently verify the
screenshot files or their contents.

## Responsible-use note

Antigravity was used to inspect and test the existing student project.
The testing prompts instructed it not to modify source code. Test
outcomes are recorded as reported by the tool; screenshots, manual
checks and any further changes should only be documented after they are
actually verified.
