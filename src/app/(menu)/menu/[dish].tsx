import { Redirect, useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { OrderButton } from '@/components/order-button'
import { canChooseDishes, useBooking } from '@/context/booking'
import { PhotoPlaceholder } from '@/components/photo-placeholder'
import { BodyText, Screen, ScreenTitle } from '@/components/screen'
import { colors } from '@/constants/theme'
import { menuItems } from '@/data/menu'
import { formatPrice } from '@/utils/format-price'

export default function DishDetailsScreen() {
  const router = useRouter()
  const { slot, addDish } = useBooking()
  const [quantity, setQuantity] = useState(1)
  const { dish } = useLocalSearchParams<{ dish: string }>()
  const item = menuItems.find((item) => item.name === dish)

  if (!item) {
    return <Redirect href="/menu" />
  }

  return (
    <Screen>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        style={styles.backButton}
        onPress={() => router.dismissTo('/menu')}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>
      <PhotoPlaceholder />
      <ScreenTitle>{item.name}</ScreenTitle>
      <BodyText>{formatPrice(item.price)}</BodyText>
      {canChooseDishes(slot) && (
        <>
          <View style={styles.stepper}>
            <BodyText>Qty</BodyText>
            <Pressable accessibilityRole="button" accessibilityLabel="Decrease quantity"
              disabled={quantity === 1} style={[styles.step, quantity === 1 && styles.disabled]}
              onPress={() => setQuantity((value) => Math.max(1, value - 1))}>
              <BodyText>−</BodyText>
            </Pressable>
            <BodyText>{String(quantity)}</BodyText>
            <Pressable accessibilityRole="button" accessibilityLabel="Increase quantity"
              disabled={quantity === 10} style={[styles.step, quantity === 10 && styles.disabled]}
              onPress={() => setQuantity((value) => Math.min(10, value + 1))}>
              <BodyText>+</BodyText>
            </Pressable>
          </View>
          <OrderButton label="Add to pre-order" onPress={() => {
            addDish(item.name, quantity)
            router.dismissTo('/menu')
          }} />
        </>
      )}
    </Screen>
  )
}

const styles = StyleSheet.create({
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  step: {
    minHeight: 56,
    minWidth: 56,
    borderWidth: 1,
    borderColor: colors.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.5 },
  backButton: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: 56,
    paddingRight: 16,
  },
  backText: {
    color: colors.terracotta,
    fontSize: 18,
    fontWeight: '700',
  },
})
