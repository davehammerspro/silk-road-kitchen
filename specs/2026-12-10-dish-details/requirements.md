# Phase 3 — Dish details requirements

Guests can inspect a dish's photo, name, and price while browsing the menu. This supports the [mission](../mission.md) and covers Phase 3 of the [roadmap](../roadmap.md).

## Screen and navigation

- Tapping any of the eight dish rows on Menu opens that dish's details. Menu is accessible through **View menu** on Home and through the **Menu** tab.
- Follow the agreed wireframe layout and the existing Menu styling. From top to bottom, the screen contains **← Back** at the top left, a large `PhotoPlaceholder`, the dish name, and its price in UZS. Follow the colors, text sizing, and contrast in the [tech stack](../tech-stack.md).
- **← Back** returns to Menu. The tab bar stays visible with **Menu** active on both screens.
- Keep the route within the Menu tab using Expo Router. A nested stack with the dish name in the URL is one option.

## Data and scope

- Reuse the existing mock menu data and shared price formatter. Keep the `MenuItem` fields defined in the tech stack. Show prices such as **45 000 UZS**.
- The detail screen contains only the four elements listed above, alongside the existing tab bar. The quantity stepper and **Add to pre-order** action belong to Phase 5.

The [design folders](../../docs/README.md) currently contain placeholders. The agreed layout is recorded above, and the tech stack supplies the data model.
