import { useLocalSearchParams } from 'expo-router'
import { BodyText, Screen } from '@/components/screen'

export default function BookingConfirmedScreen() {
  const { number } = useLocalSearchParams<{ number?: string }>()

  return (
    <Screen title="Booking confirmed">
      {number && <BodyText>{`No. ${number}`}</BodyText>}
    </Screen>
  )
}
