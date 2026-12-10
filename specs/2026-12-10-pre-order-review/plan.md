# Phase 6 — Pre-order review plan

1. **Connect the review to the booking draft.** Open `/pre-order` from the existing Menu action. Read the slot and dishes from the shared booking context. Wire **← Back** to Menu and preserve the current selections.
2. **Build the review and quantity controls.** Follow the agreed wireframe. Render the slot summary, dish rows, subtotals, divider, bold total, and full-width **Confirm booking** button. Update the shared draft from the row controls and recalculate the amounts. Keep the tab bar visible.
3. **Handle the review entry states.** Check the two-hour cutoff on entry and clear the dishes when it has closed. Show the appropriate message for an empty draft or closed cutoff, and route guests without a booking to **Book a table**. The confirmation button has no action or navigation in Phase 6. Phase 7 connects it to `BookingService.createBooking`.
4. **Verify the phase.** Run the required TypeScript check and web walkthrough in [validation.md](validation.md), and inspect the dev server log before merge.
