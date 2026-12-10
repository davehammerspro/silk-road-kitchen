# Phase 8 — Booking confirmed requirements

After confirming a table, guests can see their confirmation number and booking summary and open the Bookings tab. Phase 7 saves the booking locally. Phase 9 adds the saved booking list and cancellation. [Mission](../mission.md) · [Roadmap](../roadmap.md) · [Tech stack](../tech-stack.md)

## Booking lookup

- On `/booking-confirmed`, use the `number` URL parameter to load the saved booking from AsyncStorage through the existing storage code. Reloading the URL shows the same saved booking.
- If the number is absent or does not match a saved booking, show **Booking not found** and a large full-width **Home** button that opens Home.

## Screen layout

Follow the supplied Booking confirmed wireframe description and the app’s existing colors and high-contrast styles. Use text at least 18 pt and full-width action buttons at least 56 px high. The repository’s design directories currently contain placeholders. [Design folder](../../docs/README.md)

1. Display a large circled tick using a React Native `View` and a `Text` containing **✓**. Use the built-in components without adding an icon library.
2. Show **Booking confirmed** and the saved number in the format **No. 1024**.
3. Show the saved date, time, guest count, and table on one summary line, for example **Fri 11 Dec · 19:00 · 4 guests · Table 5**. Use **1 guest** for a solo booking.
4. When the saved booking has dishes, show the pre-order total in UZS, for example **Pre-order: 95 000 UZS**. Omit the line for a booking without dishes.
5. Show one large, full-width **My bookings** button.

Keep the tab bar hidden on this route, including when a booking is missing. **My bookings** opens the existing Bookings tab and replaces the confirmation screen so Back cannot reopen it.
