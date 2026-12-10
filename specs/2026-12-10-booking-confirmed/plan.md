# Phase 8 — Booking confirmed plan

## 1. Load the saved booking

- Keep the confirmation number in the existing `/booking-confirmed?number=…` URL.
- Use the existing booking storage to look up the saved booking by its number. Wait for the lookup before showing the result.

## 2. Build the confirmation screen

- Use the supplied wireframe description and existing styles for the tick, title, confirmation number, booking summary, optional pre-order total, and full-width action.
- Show the missing-booking screen with its Home button when the number is absent or has no matching saved booking.

## 3. Connect navigation and verify

- Replace the confirmation screen with the Bookings tab when the guest taps **My bookings**. Keep the tab bar hidden on the confirmation route.
- Run the merge checks and web walkthrough in [validation.md](validation.md).
