import type { MenuItem } from '@/types/menu-item'

export const menuItems: MenuItem[] = [
  { category: 'Plov', name: 'Tashkent plov', price: 45000, prepTime: 60 },
  { category: 'Plov', name: 'Wedding plov', price: 55000, prepTime: 70 },
  { category: 'Salads', name: 'Achichuk salad', price: 25000, prepTime: 10 },
  { category: 'Salads', name: 'Olivier salad', price: 28000, prepTime: 15 },
  { category: 'Soups', name: 'Shurpa', price: 35000, prepTime: 40 },
  { category: 'Soups', name: 'Lagman soup', price: 38000, prepTime: 30 },
  { category: 'Drinks', name: 'Green tea', price: 8000, prepTime: 5 },
  { category: 'Drinks', name: 'Compote', price: 10000, prepTime: 5 },
]
