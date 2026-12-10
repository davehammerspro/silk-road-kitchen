import { getMockBookings } from '../data/mock-bookings'
import { isTableFree, tables } from '../data/tables'
import { bookingTimes, hasPassed } from '../utils/booking-date'

export const BookingService = {
  findFreeTable(date: string, time: string, guests: number, now = new Date()) {
    if (!bookingTimes.includes(time) || hasPassed(date, time, now)) {
      return undefined
    }

    const bookings = getMockBookings(now)
    return tables.find((table) => table.seats >= guests && isTableFree(table, date, time, bookings))
  },

  suggestTime(date: string, time: string, guests: number, now: Date) {
    const requestedIndex = bookingTimes.indexOf(time)

    for (let distance = 1; distance < bookingTimes.length; distance++) {
      const later = bookingTimes[requestedIndex + distance]
      const earlier = bookingTimes[requestedIndex - distance]
      if (later && BookingService.findFreeTable(date, later, guests, now)) return later
      if (earlier && BookingService.findFreeTable(date, earlier, guests, now)) return earlier
    }

    return undefined
  },
}
