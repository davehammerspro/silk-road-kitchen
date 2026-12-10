import { useRouter } from 'expo-router'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { PhotoPlaceholder } from '@/components/photo-placeholder'
import { BodyText, Screen } from '@/components/screen'
import { colors } from '@/constants/theme'
import { useBooking } from '@/context/booking'
import { formatBookingDate } from '@/utils/booking-date'
import { menuItems } from '@/data/menu'
import { formatPrice } from '@/utils/format-price'

const categories = [...new Set(menuItems.map((item) => item.category))]

export default function MenuScreen() {
  const router = useRouter()
  const { slot } = useBooking()

  return (
    <Screen title="Menu">
      {slot && (
        <BodyText>
          {`Time available: ${formatBookingDate(slot.date)} · ${slot.time} · ${slot.guests} ${slot.guests === 1 ? 'guest' : 'guests'} · Table ${slot.table.number}`}
        </BodyText>
      )}
      {categories.map((category) => (
        <View key={category} style={styles.category}>
          <Text accessibilityRole="header" style={styles.heading}>{category}</Text>
          {menuItems.filter((item) => item.category === category).map((item) => (
            <Pressable
              key={item.name}
              accessibilityRole="button"
              accessibilityLabel={`${item.name}, ${formatPrice(item.price)}`}
              style={({ pressed }) => [styles.row, pressed && styles.pressedRow]}
              onPress={() => router.push({
                pathname: '/menu/[dish]',
                params: { dish: item.name },
              })}>
              <PhotoPlaceholder style={styles.thumbnail} />
              <View style={styles.dish}>
                <BodyText>{item.name}</BodyText>
                <BodyText>{formatPrice(item.price)}</BodyText>
              </View>
            </Pressable>
          ))}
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
