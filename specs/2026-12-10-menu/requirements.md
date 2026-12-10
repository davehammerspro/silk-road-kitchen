# Phase 2 — Menu requirements

Guests can browse dishes with photos and clear prices in UZS, as described in the [mission](../mission.md). This phase covers menu browsing in the [roadmap](../roadmap.md). Use TypeScript, Expo Router, and React Native `StyleSheet` as specified in the [tech stack](../tech-stack.md).

## Menu data

Define `MenuItem` in its own small TypeScript file. It has four fields: `name` and `category` are strings, `price` is a number in UZS, and `prepTime` is a number in minutes. Keep the eight mock records in a separate small TypeScript file, in the order shown below.

| Category | Name | Price (UZS) | Prep time (minutes) |
| --- | --- | ---: | ---: |
| Plov | Tashkent plov | 45 000 | 60 |
| Plov | Wedding plov | 55 000 | 70 |
| Salads | Achichuk salad | 25 000 | 10 |
| Salads | Olivier salad | 28 000 | 15 |
| Soups | Shurpa | 35 000 | 40 |
| Soups | Lagman soup | 38 000 | 30 |
| Drinks | Green tea | 8 000 | 5 |
| Drinks | Compote | 10 000 | 5 |

Add one shared price formatter that groups thousands with spaces and appends the currency label, for example `45 000 UZS`. Use it for every displayed price on Menu and reuse it for price displays in later phases. Prep times are stored in the data for later use.

## Screen and navigation

- Keep the **Menu** title and the bottom tab bar. **View menu** on Home and the **Menu** tab both open this screen.
- Use a single scrolling list with headings in this order: **Plov**, **Salads**, **Soups**, **Drinks**.
- Each row shows a small **Photo** placeholder using the existing `PhotoPlaceholder` component, followed by the dish name and formatted price.
- Use the warm background, terracotta active tab, and high-contrast text at least 18 pt as specified in the tech stack.
- Dish rows are display-only. Phase 3 adds dish details and Phase 5 adds the **+** buttons for pre-ordering.

The Menu layout above is the agreed design for this phase. The [design folders](../../docs/README.md) are awaiting wireframes and UML images. The data model in the tech stack supplies the `MenuItem` fields.
