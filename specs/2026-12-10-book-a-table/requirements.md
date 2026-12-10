# Phase 4 — Book a table requirements

Guests can check table availability and carry a selected slot into Menu. This supports the guest booking flow in the [mission](../mission.md) and covers Phase 4 of the [roadmap](../roadmap.md).

## Screen and inputs

- **Home → Book a table** opens the booking form. The agreed wireframe shows the title **Book a table**, then **Date**, **Time**, **Guests** with a stepper such as **− 4 +**, and a large **Find a table** button. The tab bar stays visible with **Home** active.
- Show a row of large date chips for today and the next 13 calendar days. Use labels such as **Fri 18 Dec**.
- Show hourly time chips from **11:00** through **21:00**, inclusive. The restaurant closes at **23:00**. Disable times that have already passed when today is selected.
- Start the guest stepper at 2 and keep it within 1–6 guests.
- Use the styling in the [tech stack](../tech-stack.md), including full-width action buttons at least 56 px high. Use the existing Expo, React Native, and Expo Router stack without adding a library.

## Availability

- Tables 1–4 seat 2 guests each, tables 5–8 seat 4 each, and tables 9–10 seat 6 each.
- **Find a table** calls `BookingService.findFreeTable(date, time, guests)`. The service filters by capacity, checks `Table.isFree(date, time)`, and picks the smallest free table that seats the party.
- Keep existing mock bookings in a small data file. Compute the next Friday from today and make all ten tables busy at **20:00**. Keep **19:00** free that Friday.
- If the selected hour is unavailable, show **no free table** and offer the nearest free hour for the same party size on the same day. Consider eligible hours in both directions and prefer the later hour if two are equally close.
- Show the suggestion as a large button, for example **21:00 is free - choose it**. Tapping it selects that time on **Book a table**. The guest taps **Find a table** again to check it.
- If the selected day has no eligible free hour, show **No free table on this day. Please choose another date.**

## Menu handoff

- When a table is free, store the date, time, guest count, and table in React context and open Menu.
- During a booking, show the availability message in the slot line at the top of Menu, for example **Time available: Fri 18 Dec · 19:00 · 4 guests · Table 5**. Returning to **Book a table** preserves the chosen values.
- Phase 4 keeps the slot in memory. Phase 7 creates and saves the booking.

The wireframe photos and UML diagrams are pending. This spec uses the agreed wireframe above and the [tech stack's data model](../tech-stack.md). [Design folder](../../docs/README.md)
