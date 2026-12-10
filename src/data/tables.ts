export type Table = {
  number: number
  seats: number
}

// Keep tables in capacity order so the first match is the smallest.
export const tables: Table[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 2 },
  { number: 4, seats: 2 },
  { number: 5, seats: 4 },
  { number: 6, seats: 4 },
  { number: 7, seats: 4 },
  { number: 8, seats: 4 },
  { number: 9, seats: 6 },
  { number: 10, seats: 6 },
]

type OccupiedSlot = {
  tableNumber: number
  date: string
  time: string
}

export function isTableFree(table: Table, date: string, time: string, bookings: OccupiedSlot[]) {
  return !bookings.some((booking) =>
    booking.tableNumber === table.number && booking.date === date && booking.time === time
  )
}
