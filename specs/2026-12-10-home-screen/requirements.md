# Phase 1 — Home requirements

Home gives guests a starting point for booking a table or browsing the menu, as described in the [mission](../mission.md). This phase covers the app shell, Home, and the destination placeholders in the [roadmap](../roadmap.md). Use Expo Router, TypeScript, and React Native `StyleSheet` per the [tech stack](../tech-stack.md).

## Home layout

Follow the Home wireframe supplied for this phase. The drawing photos and UML diagrams have yet to be added to the [design folders](../../docs/README.md).

1. Show **Silk Road Kitchen** at the top.
2. Show a reusable `PhotoPlaceholder` component where the photo goes. Use a light grey box with a thin border and the word **Photo**. Build it with styled React Native views and text so Phase 2 can reuse it for dishes.
3. Show **Open daily 11:00-23:00**.
4. Show **Book a table**, then **View menu**, as full-width buttons at least 56 px high.
5. Show the bottom tab bar in this order: **Home**, **Menu**, **Bookings**.

Use terracotta `#B5502B` for the buttons and active tab, `#FFF8F0` for the background, and `#222222` for text on the light background. Keep text at least 18 pt and maintain high contrast.

## Navigation and scope

- The app opens on Home. **View menu** selects the Menu tab, whose screen shows only **Menu** and **Coming soon**.
- **Book a table** opens a separate screen with **Book a table** and **Coming soon**. The tab bar remains visible and still has exactly three tabs.
- The Bookings tab shows **My bookings** and **No bookings yet**.
- Phase 1 uses placeholder screens. Menu browsing, booking forms, and saved bookings are covered in later roadmap phases.
