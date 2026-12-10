import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Table } from '@/data/tables'
import { dateKey, isPreOrderOpen } from '@/utils/booking-date'

type BookingDraft = {
  date: string
  time: string
  guests: number
}

type BookingSlot = BookingDraft & { table: Table }

type Selection = {
  slot: BookingSlot | null
  quantities: Partial<Record<string, number>>
}

type BookingState = Selection & {
  draft: BookingDraft
  setDraft: (draft: BookingDraft) => void
  addDish: (name: string, quantity: number) => void
  setSlot: (slot: BookingSlot | null) => void
}

const BookingContext = createContext<BookingState | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft>(() => ({
    date: dateKey(new Date()),
    time: '',
    guests: 2,
  }))
  const [selection, setSelection] = useState<Selection>({ slot: null, quantities: {} })

  function setSlot(slot: BookingSlot | null) {
    const keepDishes = canChooseDishes(slot)
    setSelection((previous) => ({
      slot,
      quantities: keepDishes ? previous.quantities : {},
    }))
  }

  function addDish(name: string, quantity: number) {
    const now = new Date()
    setSelection((previous) => {
      if (!canChooseDishes(previous.slot, now)) return previous

      return {
        ...previous,
        quantities: {
          ...previous.quantities,
          [name]: (previous.quantities[name] ?? 0) + quantity,
        },
      }
    })
  }

  return (
    <BookingContext.Provider value={{ draft, setDraft, ...selection, setSlot, addDish }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const booking = useContext(BookingContext)
  if (!booking) throw new Error('BookingProvider is missing')
  return booking
}

export function canChooseDishes(slot: BookingSlot | null, now = new Date()) {
  return slot !== null && isPreOrderOpen(new Date(`${slot.date}T${slot.time}:00`), now)
}
