# Phase 9 — My Bookings and cancel requirements

Guests can find their saved confirmation number and pre-order details after booking. Cancelling releases the table for another party and removes the order from the simulated kitchen. Use the existing Expo Router tabs, React Native styles, and AsyncStorage records. [Mission](../mission.md) · [Roadmap](../roadmap.md) · [Tech stack](../tech-stack.md)

## Screen and booking cards

- Follow the supplied My bookings wireframe description and existing styles. The repository's wireframe and UML directories contain placeholders. [Design folder](../../docs/README.md)
- Open **My bookings** from the **Bookings** tab or the **My bookings** button on **Booking confirmed**. Show the **My bookings** title and keep the tab bar visible with **Bookings** active.
- Reload saved bookings every time the tab gains focus. Show one card per saved booking, ordered by date and time, soonest first.
- Show the date and time in bold, for example **Fri 11 Dec · 19:00**. Include **4 guests · Table 5**, **No. 1024**, and the saved status (**confirmed** or **cancelled**). Use **1 guest** for a solo booking.
- When the booking has a pre-order, display the dishes and quantities, for example **Tashkent plov ×1, Achichuk salad ×2**, and the total in UZS, for example **Total 95 000 UZS**.
- When there are no saved bookings, show **No bookings yet** and a full-width **Book a table** button at least 56 px high that opens the booking form. Use the existing high-contrast styles and text at least 18 pt.

## Cancellation

- Show a full-width **Cancel** button at least 56 px high only for confirmed bookings whose start time is still in the future.
- Tapping **Cancel** replaces the button inside the card with **Cancel this booking?**, **Yes, cancel**, and **No**. Tapping **No** dismisses the prompt and restores the **Cancel** button.
- Tapping **Yes, cancel** saves the booking as **cancelled** and removes the simulated kitchen order for its confirmation number. Keep the cancelled card and its pre-order details and total. The cancelled card has no **Cancel** button.
- The table becomes available for the same date and time. The cancelled status and kitchen order removal persist across app restarts.
