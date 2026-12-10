import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Table } from '@/data/tables'
import { dateKey } from '@/utils/booking-date'

type BookingDraft = {
  date: string
  time: string
  guests: number
}

type BookingSlot = BookingDraft & { table: Table }

type BookingState = {
  draft: BookingDraft
  setDraft: (draft: BookingDraft) => void
  slot: BookingSlot | null
  setSlot: (slot: BookingSlot | null) => void
}

const BookingContext = createContext<BookingState | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft>(() => ({
    date: dateKey(new Date()),
    time: '',
    guests: 2,
  }))
  const [slot, setSlot] = useState<BookingSlot | null>(null)

  return (
    <BookingContext.Provider value={{ draft, setDraft, slot, setSlot }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const booking = useContext(BookingContext)
  if (!booking) throw new Error('BookingProvider is missing')
  return booking
}
