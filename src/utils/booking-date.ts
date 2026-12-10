export const bookingTimes = Array.from({ length: 11 }, (_, index) => `${11 + index}:00`)

export function calendarDate(day: Date, daysAhead = 0) {
  return new Date(day.getFullYear(), day.getMonth(), day.getDate() + daysAhead)
}

export function dateKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function formatBookingDate(date: string) {
  const day = new Date(`${date}T00:00:00`)
  const weekday = day.toLocaleDateString('en-GB', { weekday: 'short' })
  const month = day.toLocaleDateString('en-GB', { month: 'short' })
  return `${weekday} ${day.getDate()} ${month}`
}

export function hasPassed(date: string, time: string, now: Date) {
  return new Date(`${date}T${time}:00`) < now
}

export function isPreOrderOpen(bookingStart: Date, now: Date) {
  const twoHours = 2 * 60 * 60 * 1000
  return bookingStart.getTime() - now.getTime() >= twoHours
}
