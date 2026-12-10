import { demoCustomer } from '../constants/customer'
import { getMockBookings } from '../data/mock-bookings'
import { isTableFree, tables } from '../data/tables'
import type { Booking, BookingSlot, OrderItem } from '../types/booking'
import { bookingTimes, hasPassed, isPreOrderOpen } from '../utils/booking-date'
import { loadBookingRecords, saveBookingRecords } from './booking-storage'
import { Kitchen } from './kitchen'

function occupiedSlots(bookings: Booking[], now: Date) {
  return [
    ...getMockBookings(now),
    ...bookings
      .filter(({ status }) => status !== 'cancelled')
      .map(({ date, time, table }) => ({ date, time, tableNumber: table.number })),
  ]
}

function availableTable(date: string, time: string, guests: number, now: Date,
  occupied: ReturnType<typeof occupiedSlots>) {
  if (!bookingTimes.includes(time) || hasPassed(date, time, now)) return undefined
  return tables.find((table) => table.seats >= guests && isTableFree(table, date, time, occupied))
}

function confirm(booking: Booking) {
  booking.status = 'confirmed'
}

type ConfirmationResult =
  | { status: 'confirmed'; confirmationNumber: number }
  | { status: 'table-taken' }
  | { status: 'cutoff-passed' }

async function saveBooking(slot: BookingSlot, dishes: OrderItem[]): Promise<ConfirmationResult> {
  const records = await loadBookingRecords()
  const existing = records.bookings.find(({ requestId }) => requestId === slot.requestId)
  if (existing?.status === 'confirmed') {
    return { status: 'confirmed', confirmationNumber: existing.confirmationNumber }
  }

  const now = new Date()
  const { date, time, table } = slot
  if (hasPassed(date, time, now) || !isTableFree(table, date, time, occupiedSlots(records.bookings, now))) {
    return { status: 'table-taken' }
  }

  const bookingStart = new Date(`${date}T${time}:00`)
  if (dishes.length && !isPreOrderOpen(bookingStart, now)) {
    return { status: 'cutoff-passed' }
  }

  const confirmationNumber = records.lastConfirmationNumber + 1
  const booking: Booking = { ...slot, customer: demoCustomer, confirmationNumber, status: 'requested' }
  if (dishes.length) {
    booking.preOrder = { items: dishes }
    records.kitchenOrders.push(Kitchen.sendPreOrder(booking.preOrder, confirmationNumber, bookingStart))
  }
  confirm(booking)
  records.bookings.push(booking)
  records.lastConfirmationNumber = confirmationNumber
  await saveBookingRecords(records)
  return { status: 'confirmed', confirmationNumber }
}

async function cancelBooking(confirmationNumber: number) {
  const records = await loadBookingRecords()
  const booking = records.bookings.find((saved) => saved.confirmationNumber === confirmationNumber)
  if (booking?.status !== 'confirmed' || !isUpcoming(booking)) return booking

  booking.status = 'cancelled'
  records.kitchenOrders = records.kitchenOrders.filter(
    (order) => order.confirmationNumber !== confirmationNumber,
  )
  await saveBookingRecords(records)
  return booking
}

export function isUpcoming({ date, time }: Booking) {
  return new Date(`${date}T${time}:00`).getTime() > Date.now()
}

// Each change reads storage after the previous write has finished.
let pendingSave = Promise.resolve()

function queueSave<T>(save: () => Promise<T>) {
  const result = pendingSave.then(() => {
    const locks = globalThis.navigator?.locks
    // Browser tabs on the same origin share the same saved bookings.
    if (locks) return locks.request('silk-road-kitchen:bookings', save)
    return save()
  })
  pendingSave = result.then(() => {}, () => {})
  return result
}

export const BookingService = {
  async findFreeTable(date: string, time: string, guests: number, now = new Date()) {
    const { bookings } = await loadBookingRecords()
    return availableTable(date, time, guests, now, occupiedSlots(bookings, now))
  },

  async suggestTime(date: string, time: string, guests: number, now: Date) {
    const { bookings } = await loadBookingRecords()
    const occupied = occupiedSlots(bookings, now)
    const requestedIndex = bookingTimes.indexOf(time)

    for (let distance = 1; distance < bookingTimes.length; distance++) {
      const later = bookingTimes[requestedIndex + distance]
      const earlier = bookingTimes[requestedIndex - distance]
      if (later && availableTable(date, later, guests, now, occupied)) return later
      if (earlier && availableTable(date, earlier, guests, now, occupied)) return earlier
    }

    return undefined
  },

  createBooking(slot: BookingSlot, dishes: OrderItem[]) {
    return queueSave(() => saveBooking(slot, dishes))
  },

  cancelBooking(confirmationNumber: number) {
    return queueSave(() => cancelBooking(confirmationNumber))
  },
}
