import { menuItems } from '@/data/menu'
import type { MenuItem } from '@/types/menu-item'

type OrderItem = { item: MenuItem; quantity: number }

export function selectedDishes(quantities: Partial<Record<string, number>>): OrderItem[] {
  const dishes: OrderItem[] = []
  for (const item of menuItems) {
    const quantity = quantities[item.name] ?? 0
    if (quantity > 0) dishes.push({ item, quantity })
  }
  return dishes
}

export function subtotal({ item, quantity }: OrderItem) {
  return item.price * quantity
}

export function total(dishes: OrderItem[]) {
  return dishes.reduce((amount, dish) => amount + subtotal(dish), 0)
}
