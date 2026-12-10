import AsyncStorage from '@react-native-async-storage/async-storage'
import type { Booking } from '@/types/booking'
import type { KitchenOrder } from './kitchen'

const storageKey = 'silk-road-kitchen:bookings'

type BookingRecords = {
  bookings: Booking[]
  kitchenOrders: KitchenOrder[]
  lastConfirmationNumber: number
}

export async function loadBookingRecords(): Promise<BookingRecords> {
  const stored = await AsyncStorage.getItem(storageKey)
  return stored === null
    ? { bookings: [], kitchenOrders: [], lastConfirmationNumber: 1023 }
    : JSON.parse(stored)
}

// Save all three parts of a confirmation together.
export function saveBookingRecords(records: BookingRecords) {
  return AsyncStorage.setItem(storageKey, JSON.stringify(records))
}
