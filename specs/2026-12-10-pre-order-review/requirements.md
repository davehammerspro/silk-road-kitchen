# Phase 6 — Pre-order review requirements

Guests review and adjust optional dishes for their selected table slot before confirmation. Reuse the mock menu data, React booking context, Expo Router, and StyleSheet styling. [Mission](../mission.md) · [Roadmap](../roadmap.md) · [Tech stack and UML operations](../tech-stack.md) · [Design folder](../../docs/README.md)

## Review layout and editing

- Follow the agreed Pre-order wireframe. Show **Pre-order**, the slot summary in the form **Fri 11 Dec · 19:00 · 4 guests**, then one row per selected dish, for example **Tashkent plov  − 1 +  45 000 UZS**. Follow the rows with a divider, a bold total such as **Total 95 000 UZS**, and the full-width **Confirm booking** button. Keep the tab bar visible. Use the size and contrast rules in the tech stack.
- Each row has **−** and **+** controls that change the quantity by one. Pressing **−** at quantity 1 removes the row. Show the row subtotal (quantity × price) and omit the unit price. Use small functions for the class diagram’s `subtotal()` and `total()` operations. Update the subtotal and total immediately and format all amounts with spaced thousands and the UZS label.
- **← Back** returns to Menu with the current selections intact, including any edits made on the review.

## Entry states and phase boundary

- With an eligible slot and zero dishes, show **No dishes. You can still book the table.** and **Confirm booking**.
- Check the cutoff when the review opens, using the booking time and the phone’s local time. If the booking is less than two hours away, clear the dishes from the draft, hide the total line and its divider, and show **Pre-order closes 2 hours before your booking** and **Confirm booking**. Exactly two hours remains eligible. Eligibility stays as evaluated on entry while the review is open. Phase 7 checks again at confirmation.
- When `/pre-order` opens without a booking in progress, show **Choose a time first** and a full-width **Book a table** button that opens the booking screen.
- **Confirm booking** is visible with a booking slot and has no action or navigation in Phase 6. Phase 7 connects it to `BookingService.createBooking`.
