# Charitree manual test checklist

Use these checks before merging/deploying. No test responses or donations are submitted to a server.

## Navigation
- [ ] Home opens from `index.html`.
- [ ] Explore Campaigns opens from the header and homepage CTAs.
- [ ] Each campaign card opens the matching details URL.
- [ ] Logo returns to Home from every page.
- [ ] Mobile menu opens, closes, and closes after choosing a link.
- [ ] Keyboard Escape closes the mobile menu.

## Explore page
- [ ] Search finds a campaign by title, category, location and description.
- [ ] Category filters show only the selected category.
- [ ] Sort options change campaign order.
- [ ] Empty results message and Clear filters work.
- [ ] Save/unsave works and saved count updates.
- [ ] Saved campaigns remain saved after refresh.
- [ ] Recently viewed section appears after opening a campaign detail page.

## Campaign details and donation
- [ ] `?id=education`, `?id=clean-water` and `?id=food-support` show the correct campaign.
- [ ] Unknown IDs fall back to the first available campaign.
- [ ] Progress percent is calculated from raised and goal values.
- [ ] Suggested donation amounts update the impact text.
- [ ] Custom amount updates the impact text.
- [ ] Amount below Rs. 100 or above Rs. 1,000,000 shows an error.
- [ ] Invalid/blank name and invalid/blank email show inline errors.
- [ ] Valid form shows a sample confirmation and reference number.
- [ ] Confirmation explicitly says no money was transferred.
- [ ] Reset donation returns the form to its initial state.
- [ ] No card number, bank account or payment credentials are requested.

## Accessibility and responsive layout
- [ ] Skip link is keyboard-accessible.
- [ ] All form fields have labels.
- [ ] Save buttons expose pressed state and descriptive labels.
- [ ] Focus indicator is visible when tabbing.
- [ ] Layout works at desktop, tablet and mobile widths.
- [ ] Reduced-motion preference disables non-essential animation.
- [ ] Campaign artwork is marked decorative; the supplied logo has descriptive alt text.

## Donor Portal Testing

- [ ] My Donations page opens successfully.
- [ ] Donation Receipts page opens successfully.
- [ ] Impact Stories page opens successfully.
- [ ] Donor sub-navigation links open the correct pages.
# Charitree --- Manual & Browser QA Checklist

**Project:** Charitree --- Growing Hope Together\
**Contributor:** Muhammad Jawad Ahmad (26I-3028)\
**Assigned pages:** Home, Explore Campaigns, Campaign Details &
Donation\
**Test environment:** Local Python HTTP server (`http.server`) and
headless Google Chrome using Chrome DevTools Protocol (CDP)\
**Viewports:** Desktop 1280 × 800; mobile emulation 375 × 812

> Scope: This checklist records the automated browser results reported
> by Antigravity. It does not claim physical-device testing,
> cross-browser testing or separate human visual inspection.

## Test Summary

  Result                                                       Count
  ---------------------------------------------------------- -------
  Tests passed                                                    20
  Tests failed                                                     0
  Console errors / uncaught JavaScript exceptions reported         0

## 1. Home Page --- `index.html`

-   [x] Page loads with the expected title, hero heading and content.
-   [x] Header navigation links are present and Explore Campaigns
    navigates correctly.
-   [x] All 3 featured campaign cards render with titles, progress bars
    and detail links.
-   [x] Save/unsave toggles correctly, displays a toast, persists after
    reload and removes the saved item when clicked again.

**Result: PASS.**

## 2. Explore Campaigns --- `pages/explore-campaigns.html`

-   [x] Search filters campaigns for matching queries.
-   [x] Search displays the empty state when there are no matches.
-   [x] Category filters show the expected campaign; All causes restores
    all 3.
-   [x] Featured, Most progress, Lowest goal and Campaign name sorting
    work.
-   [x] Clear filters resets search, category and sorting, hides the
    empty state and restores all 3 cards.
-   [x] Each campaign card opens the matching details page with the
    correct campaign ID.
-   [x] Recently Viewed appears after visiting campaign details.

**Result: PASS.**

## 3. Campaign Details & Donation --- `pages/campaign-details.html`

-   [x] Campaign details, progress, FAQ and related campaign cards
    render.
-   [x] Donation panel appears below campaign information and is
    horizontally centered in the tested desktop layout.
-   [x] Preset donation buttons select correctly and update the impact
    preview.
-   [x] Rs. 125 is rejected with the multiples-of-Rs.-50 validation
    message.
-   [x] Rs. 150 is accepted and displays a demo confirmation.
-   [x] Rs. 100 is accepted (minimum boundary).
-   [x] Rs. 1,000,000 is accepted (maximum boundary).
-   [x] Rs. 1,000,050 is rejected with the amount-range validation
    message.
-   [x] Missing donor name and invalid email are rejected with inline
    validation messages.
-   [x] A valid sample monthly donation displays a confirmation and
    sample receipt reference.
-   [x] Confirmation states that no money has been transferred.
-   [x] Demo donation is stored in `sessionStorage` without donor name
    or email.

**Result: PASS.**

## 4. Responsive Layout & Navigation

-   [x] At 1280 × 800, all 3 pages have no horizontal overflow; desktop
    navigation is visible and mobile menu button is hidden.
-   [x] At 375 × 812, all 3 pages have no horizontal overflow; mobile
    menu button is visible and campaign cards stack in one column.
-   [x] Mobile navigation opens using the menu button.
-   [x] Escape closes the mobile navigation.
-   [x] Clicking outside the mobile navigation closes it.
-   [x] Selecting Explore Campaigns from the mobile menu navigates
    correctly.

**Result: PASS for the tested Chrome viewports.**

## 5. Browser Errors, Links & Assets

-   [x] No browser console errors or uncaught JavaScript exceptions were
    reported.
-   [x] Charitree logo image loaded successfully.
-   [x] Tested page links and anchor targets resolved successfully.
-   [x] No failed network requests were reported on clean page loads.

**Result: PASS.**

## 6. Observations and Limitations

1.  Explore search currently matches title, category, location and
    `shortDescription`; it does not match words appearing only in the
    longer `description` field (example reported: `curiosity`).
2.  At 375px mobile width, the mobile navigation panel has a small
    vertical gap below the header when the announcement bar wraps to two
    lines.
3.  No screenshot files were created during the automated headless test
    run. Visual evidence is stored separately in `docs/evidence/` only
    if verified there.
4.  Physical mobile devices and other browsers, including Safari and
    Firefox, were not tested.
5.  Only the three assigned pages were available; integration with
    teammates' pages was not tested.

## 7. Final QA Status

**Automated browser QA: 20 passed, 0 failed.**

Do not mark additional manual, physical-device, cross-browser or
visual-inspection checks as completed unless those checks are actually
performed.
