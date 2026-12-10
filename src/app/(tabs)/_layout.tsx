import { Tabs } from 'expo-router'
import { colors } from '@/constants/theme'

export const unstable_settings = {
  anchor: '(home)',
}

export default function TabsLayout() {
  return (
    <Tabs
      backBehavior="initialRoute"
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
        tabBarActiveTintColor: colors.terracotta,
        tabBarInactiveTintColor: colors.text,
        tabBarStyle: { backgroundColor: colors.background },
        tabBarLabelStyle: { fontSize: 18 },
        tabBarIconStyle: { display: 'none' },
      }}>
      <Tabs.Screen name="(home)" options={{ title: 'Home', popToTopOnBlur: true }} />
      <Tabs.Screen name="(menu)" options={{ title: 'Menu', popToTopOnBlur: true }} />
      <Tabs.Screen name="bookings" options={{ title: 'Bookings' }} />
    </Tabs>
  )
}
