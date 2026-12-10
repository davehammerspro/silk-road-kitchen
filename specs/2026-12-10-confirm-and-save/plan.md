# Phase 7 — Confirm and save plan

## 1. Create bookings and recheck availability

- Use the booking types and operations in the tech stack. Reuse the current slot, table, menu, and cutoff logic.
- Implement `BookingService.createBooking(slot, dishes)` and the transition from `requested` to `confirmed`. Recheck table availability and pre-order eligibility at confirmation.
- Use mock bookings and saved bookings together for table searches, suggested times, and confirmation. Exclude cancelled records.

## 2. Add the simulated kitchen and persistence

- Build the optional pre-order from the selected items and quantities, then send it to the simulated kitchen. Calculate the cooking start from the longest prep time.
- Use a small AsyncStorage helper to save and reload bookings, kitchen orders, and the last confirmation number. Keep storage, booking service, and kitchen logic in separate small files.
- Ensure repeat taps and retries cannot create duplicate bookings or kitchen orders.

## 3. Connect the Pre-order screen and verify

- Wire **Confirm booking** to the service. Handle a taken table and a cutoff that passes while the review is open.
- On success, clear the draft and open the minimal `/booking-confirmed` route with the returned number.
- Run the TypeScript check and the web walkthrough, including the reload and browser-console checks in [validation.md](validation.md).
