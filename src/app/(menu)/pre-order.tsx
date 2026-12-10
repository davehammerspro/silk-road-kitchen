import { useFocusEffect, useRouter } from 'expo-router'
import { useCallback, useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { BodyText, Screen, ScreenTitle } from '@/components/screen'
import { OrderButton } from '@/components/order-button'
import { colors } from '@/constants/theme'
import { canChooseDishes, useBooking } from '@/context/booking'
import { formatBookingDate } from '@/utils/booking-date'
import { formatPrice } from '@/utils/format-price'
import { selectedDishes, subtotal, total } from '@/utils/order-total'

export default function PreOrderScreen() {
  const router = useRouter()
  const { slot, quantities, adjustReviewQuantity, clearDishes } = useBooking()
  const [canChoose, setCanChoose] = useState<boolean | null>(null)

  useFocusEffect(useCallback(() => {
    const eligible = canChooseDishes(slot)
    setCanChoose(eligible)
    if (slot && !eligible) clearDishes()
  }, [slot, clearDishes]))

  if (!slot) {
    return (
      <Screen title="Pre-order" footer={
        <OrderButton label="Book a table" onPress={() => router.navigate('/book-a-table')} />
      }>
        <BodyText>Choose a time first</BodyText>
      </Screen>
    )
  }

  const dishes = canChoose ? selectedDishes(quantities) : []

  return (
    <Screen footer={<OrderButton label="Confirm booking" onPress={() => {}} />}>
      <Pressable accessibilityRole="button" style={styles.back}
        onPress={() => router.dismissTo('/menu')}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>
      <ScreenTitle>Pre-order</ScreenTitle>
      <BodyText>
        {`${formatBookingDate(slot.date)} · ${slot.time} · ${slot.guests} ${slot.guests === 1 ? 'guest' : 'guests'}`}
      </BodyText>
      {canChoose === false && <BodyText>Pre-order closes 2 hours before your booking</BodyText>}
      {canChoose && dishes.length === 0 && (
        <BodyText>No dishes. You can still book the table.</BodyText>
      )}
      {dishes.map((dish) => (
        <View key={dish.item.name} style={styles.row}>
          <View style={styles.name}><BodyText>{dish.item.name}</BodyText></View>
          <View style={styles.stepper}>
            <Pressable accessibilityRole="button" accessibilityLabel={`Remove one ${dish.item.name}`}
              style={styles.step} onPress={() => adjustReviewQuantity(dish.item.name, -1)}>
              <BodyText>−</BodyText>
            </Pressable>
            <BodyText>{String(dish.quantity)}</BodyText>
            <Pressable accessibilityRole="button" accessibilityLabel={`Add one ${dish.item.name}`}
              style={styles.step} onPress={() => adjustReviewQuantity(dish.item.name, 1)}>
              <BodyText>+</BodyText>
            </Pressable>
          </View>
          <BodyText>{formatPrice(subtotal(dish))}</BodyText>
        </View>
      ))}
      {canChoose && (
        <Text style={styles.total}>{`Total ${formatPrice(total(dishes))}`}</Text>
      )}
    </Screen>
  )
}

const styles = StyleSheet.create({
  back: { alignSelf: 'flex-start', justifyContent: 'center', minHeight: 56, paddingRight: 16 },
  backText: { color: colors.terracotta, fontSize: 18, fontWeight: '700' },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12 },
  name: { flexGrow: 1 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  step: {
    minWidth: 56,
    minHeight: 56,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.terracotta,
  },
  total: {
    borderTopWidth: 1,
    borderColor: colors.text,
    paddingTop: 16,
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
  },
})
