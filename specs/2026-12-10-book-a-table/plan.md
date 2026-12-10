# Phase 4 — Book a table plan

Start implementation after the plan, requirements, and validation are approved.

1. **Build the booking form.** Open it from Home. Add date and time chips, a guest stepper, and a full-width **Find a table** button. Keep the tab bar visible with Home active. Follow the layout and input rules in [requirements.md](requirements.md).
2. **Add mock tables and check availability.** Add the ten tables and a small mock bookings data file. Have **Find a table** call `BookingService.findFreeTable(date, time, guests)` to choose the smallest free table with enough seats.
3. **Handle suggestions and open Menu.** Offer the nearest free hour when the requested time is unavailable. Let the guest select the suggested time and check again. On success, retain the slot in React context and open Menu with the slot summary.
4. **Run the merge checks.** Run the TypeScript check and complete the web walkthrough and Expo log check in [validation.md](validation.md).
