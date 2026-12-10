# Phase 9 — My Bookings and cancel plan

## 1. Show saved bookings

- Build the My bookings screen using the supplied wireframe description and existing styles. Read the saved bookings through the existing storage code whenever the Bookings tab gains focus.
- Verify both entry points and the empty state's **Book a table** button.

## 2. Add cancellation and verify table availability

- Add the inline confirmation controls to eligible cards. Save the cancelled status and remove the matching kitchen order in one update to the existing AsyncStorage record.
- Verify that cancellation preserves the booking details and frees the table for the original slot.

## 3. Run the demo and merge checks

- Complete the timed booking demo and check cancellation, persistence, and rebooking. Run the TypeScript and Expo log checks in [validation.md](validation.md).
