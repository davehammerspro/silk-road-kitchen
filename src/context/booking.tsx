import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import type { BookingDraft, BookingSlot } from '@/types/booking'
import { dateKey, isPreOrderOpen } from '@/utils/booking-date'

type Selection = {
  slot: BookingSlot | null
  quantities: Partial<Record<string, number>>
}

type BookingState = Selection & {
  draft: BookingDraft
  setDraft: (draft: BookingDraft) => void
  addDish: (name: string, quantity: number) => void
  adjustReviewQuantity: (name: string, change: -1 | 1) => void
  clearDishes: () => void
  setSlot: (slot: Omit<BookingSlot, 'requestId'> | null) => void
  clearDraft: () => void
}

const BookingContext = createContext<BookingState | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft>(() => ({
    date: dateKey(new Date()),
    time: '',
    guests: 2,
  }))
  const [selection, setSelection] = useState<Selection>({ slot: null, quantities: {} })

  function setSlot(details: Omit<BookingSlot, 'requestId'> | null) {
    const slot = details && { ...details, requestId: `${Date.now()}-${Math.random()}` }
    const keepDishes = canChooseDishes(slot)
    setSelection((previous) => ({
      slot,
      quantities: keepDishes ? previous.quantities : {},
    }))
  }

  function clearDraft() {
    setDraft({ date: dateKey(new Date()), time: '', guests: 2 })
    setSelection({ slot: null, quantities: {} })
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

  function adjustReviewQuantity(name: string, change: -1 | 1) {
    setSelection((previous) => {
      const current = previous.quantities[name]
      if (!previous.slot || !current) return previous

      const quantities = { ...previous.quantities }
      if (current + change === 0) {
        delete quantities[name]
      } else {
        quantities[name] = current + change
      }
      return { ...previous, quantities }
    })
  }

  const clearDishes = useCallback(() => {
    setSelection((previous) => ({ ...previous, quantities: {} }))
  }, [])

  return (
    <BookingContext.Provider value={{
      draft, setDraft, ...selection, setSlot, clearDraft, addDish, adjustReviewQuantity, clearDishes,
    }}>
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
