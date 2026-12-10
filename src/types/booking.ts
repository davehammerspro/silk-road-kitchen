import type { Table } from '@/data/tables'
import type { MenuItem } from './menu-item'

export type BookingDraft = {
  date: string
  time: string
  guests: number
}

export type BookingSlot = BookingDraft & { table: Table; requestId: string }
export type OrderItem = { item: MenuItem; quantity: number }
export type PreOrder = { items: OrderItem[] }
export type Customer = { name: string; phone: string }

export type Booking = BookingSlot & {
  customer: Customer
  status: 'requested' | 'confirmed' | 'cancelled'
  confirmationNumber: number
  preOrder?: PreOrder
}
