# Phase 8 — Booking confirmed validation

## Required before merge

- Run `npx tsc --noEmit` and confirm it passes.
- Start Expo with `npx expo start --web` and complete the walkthrough below.
- Check that the Expo dev server log contains no warnings during the walkthrough. Expo Go testing is optional.

## Web walkthrough

1. From **Home**, tap **Book a table** and choose an available slot more than two hours away for four guests. Tap **Find a table**, add dishes, open **Pre-order**, and tap **Confirm booking**. Verify that the confirmation screen shows a circled tick, **Booking confirmed**, the saved confirmation number, the correct weekday, date, time, guest count, and table, and a **Pre-order** line that matches the total on the review screen. Verify that **My bookings** is full-width and the tab bar is hidden.
2. Refresh the confirmation page. Verify that the same confirmation number, summary, and pre-order total still appear.
3. Tap **My bookings**. Verify that it opens the **Bookings** tab, which displays the Phase 9 placeholder. Use the browser’s Back control and verify that the confirmation screen does not reopen.
4. Make a separate booking for one guest without selecting dishes. Verify that its confirmation shows the correct booking details, uses **1 guest**, and omits the **Pre-order** line.
5. Open `/booking-confirmed?number=9999` in a test profile where that number is unsaved, then repeat with `/booking-confirmed` without a number. In both cases verify that **Booking not found** appears, the tab bar is hidden, and the full-width **Home** button opens Home.
