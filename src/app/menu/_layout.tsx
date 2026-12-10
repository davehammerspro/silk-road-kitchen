import { Stack } from 'expo-router'
import { colors } from '@/constants/theme'

export const unstable_settings = {
  anchor: 'index',
}

export default function MenuLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    />
  )
}
