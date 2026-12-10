# Phase 1 — Home validation

Complete every required check before merging.

## Required

- [ ] Run `npx tsc --noEmit` from the project root. It exits successfully with no TypeScript errors.
- [ ] Run `npx expo start` and press `w`. The web app opens on Home and displays **Silk Road Kitchen**, a light grey box with a thin border labeled **Photo**, **Open daily 11:00-23:00**, **Book a table**, and **View menu**, in that order.
- [ ] Inspect the Home screen in the browser. Both action buttons span the available content width and are at least 56 px high. Check the colors and text sizes against [requirements.md](requirements.md) using browser developer tools.
- [ ] Check the bottom tab bar. It shows **Home**, **Menu**, and **Bookings** in that order, with the active tab in terracotta. Select each tab and check that its screen opens and the tab bar remains visible.
- [ ] From Home, click **View menu**. The Menu tab becomes active and the screen content shows only **Menu** and **Coming soon**.
- [ ] From Home, click **Book a table**. A separate screen shows **Book a table** and **Coming soon**, with the same three tabs still visible.
- [ ] Select **Bookings**. The screen shows **My bookings** and **No bookings yet**.

## Optional

- [ ] Open the app on a phone with Expo Go and repeat the screen and navigation checks.
