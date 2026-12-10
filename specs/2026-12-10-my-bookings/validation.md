# Phase 9 — My Bookings and cancel validation

## Required before merge

- Run `npx tsc --noEmit` and confirm it passes.
- Run `npx expo start --web` and complete the walkthrough. Check that the Expo dev server log contains no warnings during the walkthrough. Expo Go testing is optional.

## Web walkthrough

1. Start in a clean local test profile. On the app's web origin, run `localStorage.clear()` in the browser console and reload. Open **Bookings** and verify **No bookings yet** and a large **Book a table** button that opens the booking form.
2. Return to **Home** and start the timer. Tap **Book a table**, select next Friday at **19:00** for **4 guests**, and tap **Find a table**. Start when the slot is at least two hours away so pre-ordering is available. Add **Tashkent plov ×1** and **Achichuk salad ×2**, verify **Total 95 000 UZS** on the review, and tap **Confirm booking**. Tap **My bookings** from the confirmation screen and find the saved card in under two minutes from Home.
3. Verify that the title is **My bookings** and the tab bar is visible with **Bookings** active. Check that the card shows the correct date and time in bold, **4 guests · Table 5**, the same confirmation number as the confirmation screen, **confirmed**, both dish quantities, and **Total 95 000 UZS**.
4. Tap **Cancel** and check that the card shows **Cancel this booking?**, **Yes, cancel**, and **No**. Tap **No** and verify that the booking stays confirmed and the **Cancel** button returns.
5. Tap **Cancel**, then **Yes, cancel**. Verify that the card shows **cancelled**, keeps its dishes and total, and has no **Cancel** button. Reload and verify the same card state. Inspect the app's saved booking records in the browser and verify that `kitchenOrders` has no entry for that confirmation number.
6. From **Home**, book the same date and **19:00** slot again for four guests. Verify that the new booking gets **Table 5** and a new confirmation number. Leave the **Bookings** tab, then return through the tab bar and verify that the new booking and the cancelled booking both appear.
7. In separate local test data, check bookings at different dates and times, a past confirmed booking, and a booking without dishes. Verify soonest-first order, that a past confirmed card has no **Cancel** button, and that cards without dishes omit the dish list and total.
