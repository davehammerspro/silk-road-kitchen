# Phase 6 — Pre-order review validation

## Required before merge

1. Run `npx tsc --noEmit` and verify it passes.
2. Start the app with `npx expo start`, press `w`, and complete the web walkthrough below.
3. Check that the Expo dev server log has no warnings during the walkthrough. Expo Go verification is optional.

## Web walkthrough

1. From **Home → Book a table**, find a table for four for next Friday at 19:00. On Menu, add one Tashkent plov and two portions of a 25 000 UZS salad. Open **Pre-order**. Verify the slot summary, both rows with quantities and subtotals, the divider, **Total 95 000 UZS** in bold, the full-width **Confirm booking** button, and the visible tab bar.
2. Tap the salad row’s **−**. Verify quantity 1, subtotal **25 000 UZS**, and **Total 70 000 UZS**. Tap its **+** and verify quantity 2, subtotal **50 000 UZS**, and **Total 95 000 UZS**.
3. Tap the plov row’s **−**. Verify the plov row is removed and the total becomes **Total 50 000 UZS**. Tap **← Back** and verify Menu still shows two portions of salad with the same total and zero plov.
4. Start an eligible booking with zero dishes and take the Menu path to review. Verify **No dishes. You can still book the table.** and **Confirm booking**.
5. Open review for a slot less than two hours away. Verify **Pre-order closes 2 hours before your booking**, an empty dish selection, and **Confirm booking**. Verify that the total line and its divider are hidden. The cutoff test evaluates eligibility on entry.
6. In a fresh app session, open `/pre-order` directly. Verify **Choose a time first** and that **Book a table** opens the booking screen.
7. With an active slot, tap **Confirm booking** from the review and verify the screen stays in place and no booking is created.
