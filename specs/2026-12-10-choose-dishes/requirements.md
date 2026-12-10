# Phase 5 — Choose dishes requirements

Guests with an available booking slot can optionally choose dishes and see the total in UZS. This phase uses the existing screens, mock menu, and local React context. [Mission](../mission.md) · [Roadmap](../roadmap.md) · [Tech stack](../tech-stack.md)

## Menu

- During an eligible booking, each **+** tap adds one portion of that dish. Show the selected quantity beside each selected dish, for example **×2**.
- During a booking, always show one full-width button at the bottom of Menu. With dishes selected, show **Pre-order (3) · 95 000 UZS →** using the current sum of quantities and the sum of each dish’s price multiplied by its quantity. Format the total with spaces and the UZS label.
- With zero dishes or inside the cutoff, show **Continue without dishes →**. Both button states open `/pre-order`.
- Browsing without a booking shows dish details as usual. Hide the Menu **+** controls, the details stepper and add action, and the bottom button.

## Dish details

- Follow the agreed wireframe using the existing screen and artwork. Show the photo, name, and price, then **Qty − 1 +** and a large **Add to pre-order** button when dish selection is available. [Design folder](../../docs/README.md)
- Start the stepper at 1 and limit it to 1–10. **Add to pre-order** adds that quantity to any portions already selected and returns to Menu.
- Use the existing styling, including full-width action buttons at least 56 px high. [Tech stack](../tech-stack.md)

## Draft and cutoff

- Keep the selections in the same React context as the booking slot, across tabs and Back navigation. Keep them when the slot changes to an eligible time. If the new slot is inside the cutoff, clear the selections and show the cutoff message.
- Use the phone’s local time. Put the eligibility rule in one small pure function that takes the booking start and current time. Pre-ordering is available when the booking start is at least two hours away.
- Check eligibility when Menu opens. Inside the cutoff, disable dish selection and display **Pre-order closes 2 hours before your booking** on Menu. Hide the Menu **+** controls in that state.

## Phase handoff

- The `/pre-order` placeholder shows the title **Pre-order** and the text **Coming soon**.
- Phase 6 adds review, including reducing and removing quantities. Phase 7 adds booking confirmation and rechecks the cutoff at confirmation. [Roadmap](../roadmap.md)
