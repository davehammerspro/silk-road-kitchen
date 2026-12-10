# Phase 7 — Confirm and save requirements

Guests confirm a table from **Pre-order**, with or without dishes, and receive a confirmation number. Saving the booking makes it available after a restart and reserves the table for that slot. The simulated kitchen receives eligible pre-orders during confirmation. [Mission](../mission.md) · [Roadmap](../roadmap.md) · [Tech stack and class model](../tech-stack.md)

Use the existing Pre-order screen and the tech stack's data model as the design references. The project's wireframe and UML folders currently contain placeholders. Phase 8 owns the finished confirmation screen, and Phase 9 owns My Bookings and cancellation controls. [Design folder](../../docs/README.md)

## Confirmation sequence

1. The guest taps **Confirm booking**, which triggers the app's confirmation action.
2. The app calls `BookingService.createBooking(slot, dishes)`. The service rechecks availability and the two-hour cutoff. Availability checks count the mock bookings and all saved bookings except those with status `cancelled`. A table can only be reserved once for the same date and time.
3. When the checks pass, the service creates a `Booking` with status `requested` and calls `confirm()` to set it to `confirmed`. If the guest selected eligible dishes, create a `PreOrder` with its `OrderItem` entries, and call `Kitchen.sendPreOrder(preOrder)` during confirmation. A booking with zero dishes has no pre-order or kitchen order.
4. The service saves the records and returns the confirmation number. The first confirmed booking is 1024. Each subsequent confirmed booking increments the number by one, including after a restart.
5. The app clears both the slot and dishes from the draft and opens `/booking-confirmed`. The Phase 7 placeholder shows **Booking confirmed** and the number, for example **No. 1024**.

The root Expo Router stack contains the `(tabs)` route group and `/booking-confirmed` as sibling screens. The route group preserves the existing URLs. The confirmation screen opens directly by URL and has no tab bar. One `BookingProvider` wraps the entire stack.

## When confirmation needs another action

- If the table selected in the draft has been taken, stay on Pre-order, keep the slot and dishes in the draft, and show **Sorry, this table was just taken. Please choose another time.** with a large **Book a table** button that opens the booking screen.
- If selected dishes become ineligible before confirmation, remove the dishes and show **Pre-order closes 2 hours before your booking. Your dishes were removed.** Keep the slot and wait for the guest to tap **Confirm booking** again to book without dishes. Exactly two hours before the booking is still eligible.

## Local storage

- Use the installed and approved AsyncStorage dependency through a small storage helper. Keep booking service and kitchen logic in their own files.
- Store bookings with the customer, table, slot (date, time, and guest count), status, confirmation number, and any pre-order items.
- Store kitchen orders with the associated confirmation number, each dish and its quantity, and `cookingStart`. Calculate `cookingStart` by subtracting the longest dish `prepTime` from the booking time.
- Persist the last issued confirmation number. Bookings, kitchen orders, and the last number must survive a full app reload.
