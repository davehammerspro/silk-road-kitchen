import { tables } from './tables'
import { calendarDate, dateKey } from '../utils/booking-date'

export function getMockBookings(today: Date) {
  const daysUntilFriday = (5 - today.getDay() + 7) % 7 || 7
  const friday = dateKey(calendarDate(today, daysUntilFriday))

  return tables.map((table) => ({ date: friday, time: '20:00', tableNumber: table.number }))
}
