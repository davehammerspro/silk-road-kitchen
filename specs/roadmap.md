# Roadmap

Build and check one phase at a time on its own branch. Before coding each feature, get its plan, requirements, and validation approved. Each phase must pass `npx tsc --noEmit`.

## Phase 1 — Home

- [x] Remove the Expo example code using `npm run reset-project` and set up the Home, Menu, and Bookings tabs.
- [x] Show the restaurant name, photo, and “Open daily 11:00-23:00” on Home. “Book a table” opens the booking screen and “View menu” opens the browsing flow as those screens are added.
- [x] Keep the tabs visible on every screen except Booking confirmed.

## Phase 2 — Menu

- [x] Add the mock `MenuItem` data and group dishes under Plov, Salads, Soups, and Drinks. Show each dish’s photo, name, and price in UZS.
- [x] Open Menu from Home via “View menu” for browsing. Add the booking controls in Phase 5.

## Phase 3 — Dish details

- [x] Tap a dish to see its photo, name, and price. Add the quantity stepper and “Add to pre-order” action to the booking flow in Phase 5.

## Phase 4 — Book a table

- [x] From Home, tap “Book a table” to see date and time fields, a guests stepper, and “Find a table”.
- [x] Add the ten mock tables. When the guest taps “Find a table”, the app calls `BookingService.findFreeTable(date, time, guests)`. The service checks capacity and calls `Table.isFree(date, time)`.
- [x] If a table is free, show “time available” and open Menu with the selected slot. Otherwise, suggest another time and let the guest select it on Book a table and check again.

## Phase 5 — Choose dishes

- [x] During a booking, enable the Menu “+” buttons and the Dish details quantity stepper. “Add to pre-order” adds the selected quantity and returns to Menu. Update the running total with each addition.
- [x] Show a full-width “Pre-order (3) →” button at the bottom of Menu when three portions are selected. Use the sum of quantities for the count.
- [x] Allow pre-orders when the booking is at least two hours away. For closer bookings, disable dish selection and show “Pre-order closes 2 hours before your booking”. Keep the path to booking confirmation available.

## Phase 6 — Pre-order review

- [x] Open Pre-order from the Menu button. List each selected dish with its quantity and price, then show the total in UZS, such as “Total 95 000 UZS”.
- [x] Provide a path to “Confirm booking” from the review even when the guest chooses zero dishes or the pre-order window has closed.

## Phase 7 — Confirm and save

- [ ] On “Confirm booking”, call `BookingService.createBooking(slot, dishes)`. Recheck availability and the pre-order cutoff at confirmation. Create a confirmed booking if the table is free.
- [ ] If eligible dishes were selected, create a `PreOrder` with its `OrderItem` entries. In the same confirmation flow, the service calls `sendPreOrder(preOrder)` on `Kitchen`, which stores each dish and its quantity with the cooking start time. Calculate the start time by subtracting the longest prep time from the booking time. A booking with zero dishes has no pre-order.
- [ ] Save bookings and pre-orders using AsyncStorage and return the confirmation number. Restart the app and verify that the records can be loaded.

## Phase 8 — Booking confirmed

- [ ] After successful confirmation, show a tick, “Booking confirmed”, the number (for example, “No. 1024”), and a summary such as “Fri 19:00 - 4 guests”.
- [ ] Hide the tab bar and provide a “My bookings” button that opens the Bookings tab.

## Phase 9 — My Bookings and cancel

- [ ] Show one card per saved booking with date, time, guests, table, status, pre-ordered dishes, and total in UZS. The guest can reach My Bookings from the Bookings tab or from Booking confirmed.
- [ ] Run the demo from Home. Book Friday at 19:00 for four, add one plov and two salads, review the total, confirm, and find the booking in My Bookings in under two minutes.
- [ ] Show “Cancel” on confirmed booking cards. Tapping it sets the status to `cancelled`, saves the change, and makes the table available again for that slot.
- [ ] Verify that the cancelled status survives an app restart and the same table can be booked again.

Later (not planned yet): online payment, reviews, and loyalty points.
