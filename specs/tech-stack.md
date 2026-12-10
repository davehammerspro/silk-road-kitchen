# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early. |
| Framework | React Native with Expo | One codebase for Android and iPhone. |
| Navigation | Expo Router with file-based routes and tabs | The default Expo template includes it. |
| Data | Mock data in TypeScript files | About eight menu items across Plov, Salads, Soups, and Drinks. Ten tables with 2, 4, or 6 seats. Open daily from 11:00 to 23:00. |
| Images | Local files in `assets/` | Use one neutral placeholder until restaurant photos are available. |
| Customer | Fixed name and phone in a constants file | Guests can book without a form or account. |
| App state | React state and context | Share the booking in progress across screens. |
| Saving bookings | AsyncStorage (`@react-native-async-storage/async-storage`) | Bookings and pre-orders survive app restarts on the same phone. |
| Styling | React Native `StyleSheet` | Text is at least 18 pt. Use full-width action buttons at least 56 px high and keep text high contrast. |

Use terracotta `#B5502B` for buttons and the active tab, `#FFF8F0` for the background, and `#222222` for text. Format prices with spaces and a currency label, as in `45 000 UZS`.

## Data model

Use plain TypeScript types and small functions for the classes and operations described in the UML diagram.

| Type | Fields | Operations |
|---|---|---|
| `Customer` | `name` and `phone` are strings. | `makeBooking()` returns a `Booking`. |
| `Booking` | Date, time, guest count as a number, status (`requested`, `confirmed`, or `cancelled`), confirmation number, customer, table, and optional pre-order. | `confirm()` and `cancel()` change the status. |
| `Table` | `number` and `seats` are numbers. | `isFree(date, time)` returns a boolean. |
| `PreOrder` | `items` is an `OrderItem[]` with at least one item. | `total()` sums subtotals in UZS. `cookingStart()` subtracts the longest dish prep time from the booking time. |
| `OrderItem` | `quantity` is a number. Each item refers to a `MenuItem`. | `subtotal()` multiplies quantity by the menu item price. |
| `MenuItem` | `name` and `category` are strings. `price` in UZS and `prepTime` in minutes are numbers. | |

- One customer makes zero or more bookings. Each booking belongs to one customer.
- Each booking reserves one table. A table can appear in zero or more bookings.
- A booking owns zero or one pre-order, and a pre-order owns one or more order items. Each order item references one menu item, which can appear in zero or more order items.

`BookingService` runs inside the app. The simulated `Kitchen` stores the dishes, quantities, and cooking start time it receives.

## Running the app

Run `npx expo start` and scan the QR code with Expo Go, or press `w` to open the web app.

## What we are not using

No backend server, database, login, payment SDK, state library, or UI kit. AsyncStorage is the only new dependency approved for the MVP.
