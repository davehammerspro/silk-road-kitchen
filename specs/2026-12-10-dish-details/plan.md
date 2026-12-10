# Phase 3 — Dish details plan

Start implementation after the plan, requirements, and validation are approved.

1. **Make Menu rows tappable.** Open Dish details for the selected dish from any of the eight rows. Use a route within the Menu tab, such as a nested stack with the dish name in the URL. Read the dish from the existing menu data.
2. **Build the Dish details screen.** Add **← Back** at the top left, then show a large `PhotoPlaceholder`, the dish name, and its price using the shared UZS formatter. Keep the Menu tab visible and active. Follow [requirements.md](requirements.md).
3. **Run the merge checks.** Run `npx tsc --noEmit` and complete the Expo web walkthrough and dev server log check in [validation.md](validation.md).
