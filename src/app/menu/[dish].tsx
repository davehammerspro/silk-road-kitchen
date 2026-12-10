import { Redirect, useLocalSearchParams, useRouter } from 'expo-router'
import { Pressable, StyleSheet, Text } from 'react-native'
import { PhotoPlaceholder } from '@/components/photo-placeholder'
import { BodyText, Screen, ScreenTitle } from '@/components/screen'
import { colors } from '@/constants/theme'
import { menuItems } from '@/data/menu'
import { formatPrice } from '@/utils/format-price'

export default function DishDetailsScreen() {
  const router = useRouter()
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
    </Screen>
  )
}

const styles = StyleSheet.create({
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
