# Phase 2 — Menu validation

Complete every required check before merging the implementation.

## Required

- [x] No warnings in the dev server log.
- [x] Run `npx tsc --noEmit` from the project root. It exits successfully with no TypeScript errors.
- [x] Review the data against the table in [requirements.md](requirements.md). Verify all eight names, categories, numeric prices in UZS, and prep times in minutes. Confirm the type and data are in separate files and the Menu uses one shared price formatter.
- [x] Run `npx expo start` and press `w`. From Home, click **View menu**. Check that the **Menu** title appears, the **Menu** tab becomes active, and the tab bar remains visible.
- [x] Switch to another tab, then click **Menu** in the tab bar. Check that it opens the same browsing screen and the tab bar remains visible.
- [x] Scroll through the menu and verify all four headings and eight dishes appear in the specified order. Each row shows a small **Photo** placeholder, the correct dish name, and a formatted price such as **45 000 UZS** or **8 000 UZS**. Verify the text and colors against the requirements. Click a dish row to confirm it stays on Menu, and check that the rows have no **+** controls.

## Optional

- [ ] Open the app on a phone with Expo Go and repeat the screen, scrolling, and navigation checks.
