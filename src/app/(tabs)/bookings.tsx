import { useFocusEffect, useRouter } from 'expo-router'
import { useCallback, useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { OrderButton } from '@/components/order-button'
import { BodyText, Screen } from '@/components/screen'
import { colors } from '@/constants/theme'
import { BookingService, isUpcoming } from '@/services/booking-service'
import { loadBookingRecords } from '@/services/booking-storage'
import type { Booking } from '@/types/booking'
import { formatBookingDate } from '@/utils/booking-date'
import { formatPrice } from '@/utils/format-price'
import { total } from '@/utils/order-total'

export default function BookingsScreen() {
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[] | 'loading' | 'error'>('loading')

  useFocusEffect(useCallback(() => {
    let active = true
    setBookings('loading')

    async function loadBookings() {
      try {
        const records = await loadBookingRecords()
        const sorted = records.bookings.sort((first, second) =>
          first.date.localeCompare(second.date) || first.time.localeCompare(second.time),
        )
        if (active) setBookings(sorted)
      } catch {
        if (active) setBookings('error')
      }
    }

    void loadBookings()
    return () => { active = false }
  }, []))

  function updateBooking(updated: Booking) {
    setBookings((current) => Array.isArray(current)
      ? current.map((booking) => booking.confirmationNumber === updated.confirmationNumber ? updated : booking)
      : current)
  }

  return (
    <Screen title="My bookings">
      {bookings === 'loading' && <BodyText>Loading bookings…</BodyText>}
      {bookings === 'error' && <BodyText>Could not load bookings</BodyText>}
      {Array.isArray(bookings) && bookings.length === 0 && (
        <>
          <BodyText>No bookings yet</BodyText>
          <OrderButton label="Book a table" onPress={() => router.navigate('/book-a-table')} />
        </>
      )}
      {Array.isArray(bookings) && bookings.map((booking) => (
        <BookingCard key={booking.confirmationNumber} booking={booking} onUpdate={updateBooking} />
      ))}
    </Screen>
  )
}

function BookingCard({ booking, onUpdate }: { booking: Booking; onUpdate: (booking: Booking) => void }) {
  const [showPrompt, setShowPrompt] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(false)
  const [started, setStarted] = useState(false)
  const { date, time, guests, table, status, confirmationNumber, preOrder } = booking
  const dishes = preOrder?.items ?? []
  const canCancel = status === 'confirmed' && !started && isUpcoming(booking)

  useEffect(() => {
    if (!canCancel) return
    const start = new Date(`${date}T${time}:00`).getTime()
    let timer: ReturnType<typeof setTimeout>
    function checkStart() {
      const remaining = start - Date.now()
      if (remaining <= 0) {
        setStarted(true)
      } else {
        timer = setTimeout(checkStart, Math.min(remaining, 2_147_483_647))
      }
    }
    checkStart()
    return () => clearTimeout(timer)
  }, [canCancel, date, time])

  async function confirmCancellation() {
    setSaving(true)
    setError(false)
    try {
      const updated = await BookingService.cancelBooking(confirmationNumber)
      if (updated) onUpdate(updated)
      setShowPrompt(false)
    } catch {
      setError(true)
    } finally {
      setSaving(false)
    }
  }

  return (
    <View style={styles.card}>
      <Text style={styles.date}>{`${formatBookingDate(date)} · ${time}`}</Text>
      <BodyText>{`${guests} ${guests === 1 ? 'guest' : 'guests'} · Table ${table.number}`}</BodyText>
      <BodyText>{`No. ${confirmationNumber}`}</BodyText>
      <BodyText>{status}</BodyText>
      {dishes.length > 0 && (
        <>
          <BodyText>{dishes.map(({ item, quantity }) => `${item.name} ×${quantity}`).join(', ')}</BodyText>
          <BodyText>{`Total ${formatPrice(total(dishes))}`}</BodyText>
        </>
      )}
      {canCancel && !showPrompt && <OrderButton label="Cancel" onPress={() => setShowPrompt(true)} />}
      {canCancel && showPrompt && (
        <>
          <BodyText>Cancel this booking?</BodyText>
          {error && <BodyText>Could not cancel booking. Try again.</BodyText>}
          <OrderButton label="Yes, cancel" onPress={confirmCancellation} disabled={saving} />
          <OrderButton label="No" onPress={() => { setShowPrompt(false); setError(false) }} disabled={saving} />
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderColor: colors.terracotta,
    borderWidth: 1,
    padding: 16,
    gap: 8,
  },
  date: { color: colors.text, fontSize: 20, fontWeight: '700' },
})
