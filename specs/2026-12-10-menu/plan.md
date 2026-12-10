# Phase 2 — Menu plan

Start implementation after the plan, requirements, and validation are approved.

1. **Define the mock menu data.** Put the `MenuItem` type and the eight dishes in separate small TypeScript files. Add a shared UZS price formatter.
2. **Build the grouped Menu screen.** Render the four categories in one scrolling list. Reuse `PhotoPlaceholder` for each dish and use the shared formatter for its price. Follow the layout and styling in [requirements.md](requirements.md).
3. **Verify both entry points.** Open Menu through **View menu** on Home and through the **Menu** tab. Check that the tab bar stays visible.
4. **Run the merge checks.** Run `npx tsc --noEmit` and complete the required web checks in [validation.md](validation.md).
