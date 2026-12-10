import { useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { OrderButton } from '@/components/order-button'
import { BodyText, Screen, ScreenTitle } from '@/components/screen'
import { colors } from '@/constants/theme'
import { loadBookingRecords } from '@/services/booking-storage'
import type { Booking } from '@/types/booking'
import { formatBookingDate } from '@/utils/booking-date'
import { formatPrice } from '@/utils/format-price'
import { total } from '@/utils/order-total'

export default function BookingConfirmedScreen() {
  const { number } = useLocalSearchParams<{ number?: string }>()
  const confirmationNumber = typeof number === 'string' ? number : ''

  return <BookingConfirmation key={confirmationNumber} number={confirmationNumber} />
}

function BookingConfirmation({ number }: { number: string }) {
  const router = useRouter()
  const [booking, setBooking] = useState<Booking | null | 'loading' | 'error'>(
    number ? 'loading' : null,
  )

  useEffect(() => {
    if (!number) return
    let active = true

    async function lookUpBooking() {
      try {
        const { bookings } = await loadBookingRecords()
        if (active) {
          setBooking(bookings.find((saved) => String(saved.confirmationNumber) === number) ?? null)
        }
      } catch {
        if (active) setBooking('error')
      }
    }

    void lookUpBooking()
    return () => { active = false }
  }, [number])

  if (booking === 'loading') {
    return <Screen><BodyText>Loading booking…</BodyText></Screen>
  }

  if (!booking || booking === 'error') {
    return (
      <Screen title={booking === 'error' ? 'Could not load booking' : 'Booking not found'}>
        <OrderButton label="Home" onPress={() => router.replace('/')} />
      </Screen>
    )
  }

  const guestLabel = booking.guests === 1 ? 'guest' : 'guests'
  const dishes = booking.preOrder?.items ?? []
  return (
    <Screen>
      <View style={styles.tickCircle} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Text style={styles.tick}>✓</Text>
      </View>
      <ScreenTitle>Booking confirmed</ScreenTitle>
      <Text style={styles.number}>{`No. ${booking.confirmationNumber}`}</Text>
      <BodyText>
        {`${formatBookingDate(booking.date)} · ${booking.time} · ${booking.guests} ${guestLabel} · Table ${booking.table.number}`}
      </BodyText>
      {dishes.length > 0 && <BodyText>{`Pre-order: ${formatPrice(total(dishes))}`}</BodyText>}
      <OrderButton label="My bookings" onPress={() => router.replace('/bookings')} />
    </Screen>
  )
}

const styles = StyleSheet.create({
  tickCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: colors.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tick: { color: colors.terracotta, fontSize: 44, fontWeight: '700' },
  number: { color: colors.text, fontSize: 24, fontWeight: '700' },
})
