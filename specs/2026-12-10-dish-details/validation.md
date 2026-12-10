# Phase 3 — Dish details validation

Complete every required check before merging the implementation.

## Required

- [x] Run `npx tsc --noEmit` from the project root. It exits successfully with no TypeScript errors.
- [x] Run `npx expo start` and press `w`. Open Menu from Home using **View menu**, then verify a dish opens its details. Switch to another tab, open Menu from the **Menu** tab, and verify the same browsing flow.
- [x] Open each of the eight dishes. Check that each details screen shows **← Back** at the top left, a large photo placeholder, the selected dish's name, and its correct price in UZS using the shared formatter. Verify the layout and styling against [requirements.md](requirements.md) and the prices against the [Menu spec](../2026-12-10-menu/requirements.md). Check that there are no quantity or pre-order controls.
- [x] On each details screen, verify the tab bar remains visible with **Menu** active. Click **← Back** and verify that Menu reopens with its tab still active.
- [x] Check that the Expo development server log contains no warnings during the walkthrough.

## Optional

- [ ] Open the app on a phone with Expo Go and repeat the navigation and dish details checks.
