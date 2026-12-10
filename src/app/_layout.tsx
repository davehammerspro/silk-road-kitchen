import { Stack } from 'expo-router'
import { BookingProvider } from '@/context/booking'

export const unstable_settings = {
  anchor: '(tabs)',
}

export default function RootLayout() {
  return (
    <BookingProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="booking-confirmed" />
      </Stack>
    </BookingProvider>
  )
}
