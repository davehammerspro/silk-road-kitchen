import { useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { BodyText, Screen } from '@/components/screen'
import { colors } from '@/constants/theme'
import { useBooking } from '@/context/booking'
import { BookingService } from '@/services/booking-service'
import { bookingTimes, calendarDate, dateKey, formatBookingDate, hasPassed } from '@/utils/booking-date'

type ChoiceProps = {
  label: string
  onPress: () => void
  selected?: boolean
  disabled?: boolean
  fullWidth?: boolean
  accessibilityLabel?: string
}

function Choice({ label, onPress, selected, disabled, fullWidth, accessibilityLabel }: ChoiceProps) {
  const highlighted = selected || fullWidth

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.choice, highlighted && styles.highlighted, disabled && styles.disabled]}>
      <Text style={[styles.label, highlighted && !disabled && styles.highlightedLabel]}>
        {label}
      </Text>
    </Pressable>
  )
}

export default function BookATableScreen() {
  const router = useRouter()
  const { draft, setDraft, setSlot } = useBooking()
  const [now, setNow] = useState(() => new Date())
  const [result, setResult] = useState<{ suggestion?: string } | null>(null)
  const dates = Array.from({ length: 14 }, (_, index) => dateKey(calendarDate(now, index)))
  const { time, guests } = draft
  const date = dates.includes(draft.date) ? draft.date : dates[0]
  const canCheck = time !== '' && !hasPassed(date, time, now)

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  function updateDraft(values: Partial<typeof draft>) {
    setDraft({ ...draft, date, ...values })
    setResult(null)
  }

  function findTable() {
    const checkedAt = new Date()
    setNow(checkedAt)
    const table = BookingService.findFreeTable(date, time, guests, checkedAt)

    if (table) {
      setResult(null)
      setSlot({ date, time, guests, table })
      router.navigate('/menu')
    } else {
      setResult({ suggestion: BookingService.suggestTime(date, time, guests, checkedAt) })
    }
  }

  return (
    <Screen title="Book a table">
      <View style={styles.field}>
        <Text accessibilityRole="header" style={styles.heading}>Date</Text>
        <ScrollView horizontal contentContainerStyle={styles.row}>
          {dates.map((day) => (
            <Choice key={day} label={formatBookingDate(day)} selected={day === date}
              onPress={() => updateDraft({ date: day })} />
          ))}
        </ScrollView>
      </View>
      <View style={styles.field}>
        <Text accessibilityRole="header" style={styles.heading}>Time</Text>
        <View style={[styles.row, styles.wrap]}>
          {bookingTimes.map((hour) => {
            const disabled = hasPassed(date, hour, now)
            return (
              <Choice key={hour} label={hour} selected={hour === time && !disabled}
                disabled={disabled} onPress={() => updateDraft({ time: hour })} />
            )
          })}
        </View>
      </View>
      <View style={styles.field}>
        <Text accessibilityRole="header" style={styles.heading}>Guests</Text>
        <View style={styles.row}>
          <Choice label="−" accessibilityLabel="Decrease guests" disabled={guests === 1}
            onPress={() => updateDraft({ guests: guests - 1 })} />
          <BodyText>{String(guests)}</BodyText>
          <Choice label="+" accessibilityLabel="Increase guests" disabled={guests === 6}
            onPress={() => updateDraft({ guests: guests + 1 })} />
        </View>
      </View>
      <Choice label="Find a table" fullWidth disabled={!canCheck} onPress={findTable} />
      {result && (
        <View accessibilityLiveRegion="polite" style={styles.field}>
          {result.suggestion ? (
            <>
              <BodyText>No free table</BodyText>
              <Choice label={`${result.suggestion} is free - choose it`} fullWidth
                disabled={hasPassed(date, result.suggestion, now)}
                onPress={() => updateDraft({ time: result.suggestion })} />
            </>
          ) : (
            <BodyText>No free table on this day. Please choose another date.</BodyText>
          )}
        </View>
      )}
    </Screen>
  )
}

const styles = StyleSheet.create({
  field: { gap: 8 },
  heading: { color: colors.text, fontSize: 22, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  wrap: { flexWrap: 'wrap' },
  choice: {
    minHeight: 56,
    minWidth: 56,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlighted: { backgroundColor: colors.terracotta },
  disabled: { backgroundColor: '#E7DED6', borderColor: '#A69B92' },
  label: { color: colors.text, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  highlightedLabel: { color: colors.white },
})
