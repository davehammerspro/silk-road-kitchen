# Phase 1 — Home plan

Start implementation after the plan, requirements, and validation are approved.

1. **Reset the Expo starter.** Run `npm run reset-project` and remove the Expo example screens from the app.
2. **Set up navigation and placeholder screens.** Use Expo Router to make Home the initial tab and add Menu and Bookings. Add a separate Book a table route inside the Home tab's navigation so the tab bar stays visible. Add the placeholder copy from [requirements.md](requirements.md).
3. **Build Home.** Follow the screen order in [requirements.md](requirements.md), add the reusable `PhotoPlaceholder` component, and connect both buttons to their destinations. Apply the [tech stack](../tech-stack.md) colors and sizes.
4. **Run the checks.** Run `npx tsc --noEmit` and complete the required web checks in [validation.md](validation.md).
