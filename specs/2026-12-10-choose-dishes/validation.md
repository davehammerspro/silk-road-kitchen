# Phase 5 — Choose dishes validation

Complete the required checks before merging the implementation.

## Required

- [x] Run `npx tsc --noEmit` from the project root and verify that it exits successfully.
- [x] Run `npx expo start` and press **w**. Start with a fresh booking draft. From **Home → Book a table**, choose next Friday at **19:00** for **4 guests** and tap **Find a table**. Verify that Menu opens. With zero dishes, verify that **Continue without dishes →** opens the **Pre-order** placeholder and that Back returns to Menu.
- [x] Open **Tashkent plov** from Menu. Verify that the stepper starts at **1** and stays within **1–10**. With **1** selected, tap **Add to pre-order** and verify that it returns to Menu. Tap **+** twice on **Achichuk salad**. Verify **×1** on the plov row, **×2** on the salad row, and **Pre-order (3) · 95 000 UZS →** on the bottom button. Tap it and verify **Pre-order** and **Coming soon**.
- [x] Return to Menu, switch tabs, then return to Menu again. Verify that the quantities and total are still present. Change to another eligible slot and verify that the selections carry over.
- [x] In a fresh app session, open **Home → View menu** without booking. Verify that Menu has no **+** or bottom button and that Dish details has no stepper or add action.
- [x] Read the pure cutoff function and verify these examples using local times. At **2 h 1 min** before the booking it returns open. At **2 h 0 min** it returns open. At **1 h 59 min** it returns closed.
- [x] If today has an enabled booking hour less than two hours away, check an available slot at that hour on web. Verify the cutoff message, hidden **+** controls, unavailable dish selection, and **Continue without dishes →** opening the placeholder. If changing from a draft with selected dishes to that slot, verify that the old selection clears.
- [x] Check that the Expo development server log contains no warnings during the web walkthrough.

## Optional

- [ ] Repeat the walkthrough on a phone using Expo Go.
