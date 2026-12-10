# Phase 4 — Book a table validation

Complete every required check before merging the implementation.

## Required

- [x] Run `npx tsc --noEmit` from the project root. It exits successfully.
- [x] Run `npx expo start` and press `w`. On web, open **Home → Book a table**. Verify the title, field order, large **Find a table** button, and visible tab bar with **Home** active.
- [x] Verify that there are 14 date chips starting with today and that the labels follow the **Fri 18 Dec** format. Check that the hourly chips run from **11:00** through **21:00** and that elapsed hours are disabled for today. Verify that the guest stepper starts at 2 and stops at 1 and 6.
- [x] Select next Friday at **20:00** for **4 guests** and tap **Find a table**. Verify **no free table** and the **21:00 is free - choose it** suggestion. Tap the suggestion, verify that **21:00** is selected and the form remains open, then tap **Find a table** again. Verify that Menu opens and its **Time available** line shows the selected date, **21:00**, **4 guests**, and the assigned table.
- [x] Select next Friday at **19:00** for **4 guests** and tap **Find a table**. Verify that Menu opens and shows **Time available: Fri 18 Dec · 19:00 · 4 guests · Table 5** at the top, using the actual date of next Friday. Return to **Book a table** and verify that the date, time, and guest count are still selected.
- [x] Verify that the table definitions and fully booked Friday fixture match [requirements.md](requirements.md). Exercise a day with no eligible free hours using temporary mock data and verify **No free table on this day. Please choose another date.** Restore the standard mock data before merging.
- [x] Check that the Expo development server log contains no warnings during the walkthrough.

## Optional

- [ ] Open the app on a phone with Expo Go and repeat the booking walkthrough.
