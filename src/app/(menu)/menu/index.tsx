import { useFocusEffect, useRouter } from 'expo-router'
import { useCallback, useState } from 'react'
import { OrderButton } from '@/components/order-button'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { PhotoPlaceholder } from '@/components/photo-placeholder'
import { BodyText, Screen } from '@/components/screen'
import { colors } from '@/constants/theme'
import { canChooseDishes, useBooking } from '@/context/booking'
import { formatBookingDate } from '@/utils/booking-date'
import { menuItems } from '@/data/menu'
import { formatPrice } from '@/utils/format-price'
import { selectedDishes, total } from '@/utils/order-total'

const categories = [...new Set(menuItems.map((item) => item.category))]

export default function MenuScreen() {
  const router = useRouter()
  const { slot, quantities, addDish } = useBooking()
  const [now, setNow] = useState(() => new Date())

  useFocusEffect(useCallback(() => {
    setNow(new Date())
  }, []))

  const canChoose = canChooseDishes(slot, now)
  const dishes = selectedDishes(quantities)
  const portions = dishes.reduce((count, dish) => count + dish.quantity, 0)

  const buttonLabel = canChoose && portions > 0
    ? `Pre-order (${portions}) · ${formatPrice(total(dishes))} →`
    : 'Continue without dishes →'

  return (
    <Screen
      title="Menu"
      footer={slot && <OrderButton label={buttonLabel} onPress={() => router.push('/pre-order')} />}>
      {slot && !canChoose && <BodyText>Pre-order closes 2 hours before your booking</BodyText>}
      {slot && (
        <BodyText>
          {`Time available: ${formatBookingDate(slot.date)} · ${slot.time} · ${slot.guests} ${slot.guests === 1 ? 'guest' : 'guests'} · Table ${slot.table.number}`}
        </BodyText>
      )}
      {categories.map((category) => (
        <View key={category} style={styles.category}>
          <Text accessibilityRole="header" style={styles.heading}>{category}</Text>
          {menuItems.filter((item) => item.category === category).map((item) => {
            const quantity = canChoose ? quantities[item.name] ?? 0 : 0

            return (
              <View key={item.name} style={styles.row}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${item.name}, ${formatPrice(item.price)}${quantity ? `, ${quantity} selected` : ''}`}
                  style={({ pressed }) => [styles.row, styles.details, pressed && styles.pressedRow]}
                  onPress={() => router.push({
                    pathname: '/menu/[dish]',
                    params: { dish: item.name },
                  })}>
                  <PhotoPlaceholder style={styles.thumbnail} />
                  <View style={styles.dish}>
                    <BodyText>{item.name}</BodyText>
                    <BodyText>{formatPrice(item.price)}</BodyText>
                  </View>
                  {quantity > 0 && <BodyText>{`×${quantity}`}</BodyText>}
                </Pressable>
                {canChoose && (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Add one ${item.name}`}
                    style={styles.addButton}
                    onPress={() => {
                      setNow(new Date())
                      addDish(item.name, 1)
                    }}>
                    <Text style={styles.addText}>+</Text>
                  </Pressable>
                )}
              </View>
            )
          })}
        </View>
      ))}
    </Screen>
  )
}

const styles = StyleSheet.create({
  category: {
    gap: 12,
  },
  heading: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  details: { flex: 1 },
  addButton: {
    minHeight: 56,
    minWidth: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.terracotta,
  },
  addText: { color: colors.terracotta, fontSize: 22, fontWeight: '700' },
  pressedRow: {
    opacity: 0.7,
  },
  thumbnail: {
    width: 72,
    height: 64,
  },
  dish: {
    flex: 1,
    gap: 4,
  },
})
