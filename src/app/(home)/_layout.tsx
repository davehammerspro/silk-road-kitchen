import { Stack } from 'expo-router'
import { colors } from '@/constants/theme'

export const unstable_settings = {
  anchor: 'index',
}

export default function HomeLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="book-a-table" />
    </Stack>
  )
}
