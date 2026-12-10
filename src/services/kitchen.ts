import type { OrderItem, PreOrder } from '@/types/booking'

export type KitchenOrder = {
  confirmationNumber: number
  items: OrderItem[]
  cookingStart: string
}

export const Kitchen = {
  sendPreOrder(preOrder: PreOrder, confirmationNumber: number, bookingStart: Date): KitchenOrder {
    const longestPrepTime = Math.max(...preOrder.items.map(({ item }) => item.prepTime))
    const cookingStart = new Date(bookingStart.getTime() - longestPrepTime * 60_000)
    return { confirmationNumber, items: preOrder.items, cookingStart: cookingStart.toISOString() }
  },
}
