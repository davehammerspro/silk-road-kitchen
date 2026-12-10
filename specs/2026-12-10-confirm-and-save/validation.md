# Phase 7 — Confirm and save validation

## Required before merge

- Run `npx tsc --noEmit` and confirm it passes.
- Start the Expo web app with `npx expo start --web` and complete the walkthrough below. Check that the dev server log has no warnings during the walkthrough.
- Expo Go testing is optional. Browser-console inspection of saved records is sufficient for this phase.

## Web walkthrough

1. Open the app on a fresh browser profile so the confirmation counter starts at 1024. From **Home**, tap **Book a table** and choose next Friday at 19:00 for four guests. Run this case more than two hours before the slot. Tap **Find a table**, add **Tashkent plov ×1** and **Achichuk salad ×2**, then open **Pre-order** and tap **Confirm booking**.
2. Verify that `/booking-confirmed` shows **Booking confirmed** and **No. 1024**. Verify that the draft is cleared by opening Pre-order again and checking that it asks you to choose a time first.
3. Fully reload the page and read the AsyncStorage records from `localStorage` in the browser console. Verify that booking 1024 is `confirmed`, uses table 5, and contains both dishes with the expected quantities. Verify that kitchen order 1024 has plov ×1, salad ×2, and a cooking start of 18:00 (19:00 minus the plov's 60-minute prep time). Verify that the stored last number is 1024.
4. Book the same date and time again after the reload, with four guests and zero dishes. Verify that the confirmation shows **No. 1025**, the saved booking uses table 6 and has no pre-order, no kitchen order exists for 1025, and the stored last number is 1025.
5. Check a slot held by mock bookings (next Friday at 20:00). Verify that **Find a table** reports it unavailable.

## Confirmation edge cases

- Open Pre-order with a valid draft, then use developer tooling to reserve the selected table for that slot before tapping **Confirm booking**. Verify that the review stays open, shows **Sorry, this table was just taken. Please choose another time.**, and preserves the slot and dishes. Check that **Book a table** opens the booking screen and that the failed confirmation created no records.
- Open Pre-order with dishes while the slot is eligible. Move the test clock to less than two hours before the slot while the review stays open. Tap **Confirm booking** and verify that the dishes disappear, **Pre-order closes 2 hours before your booking. Your dishes were removed.** appears, and no records are saved yet. Tap **Confirm booking** again and verify that the table is confirmed without a pre-order or kitchen order. Check that exactly two hours remains eligible.
- Tap **Confirm booking** repeatedly during a single save and verify that the resulting booking, confirmation number, and any kitchen order are issued once.
