import { useRouter } from 'expo-router'
import { Pressable, StyleSheet, Text } from 'react-native'
import { PhotoPlaceholder } from '@/components/photo-placeholder'
import { BodyText, Screen } from '@/components/screen'
import { useBooking } from '@/context/booking'
import { colors } from '@/constants/theme'

export default function HomeScreen() {
  const router = useRouter()
  const { setSlot } = useBooking()

  return (
    <Screen title="Silk Road Kitchen">
      <PhotoPlaceholder />
      <BodyText>Open daily 11:00-23:00</BodyText>
      <Pressable
        accessibilityRole="button"
        style={styles.button}
        onPress={() => router.push('/book-a-table')}>
        <Text style={styles.buttonText}>Book a table</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        style={styles.button}
        onPress={() => {
          setSlot(null)
          router.navigate('/menu')
        }}>
        <Text style={styles.buttonText}>View menu</Text>
      </Pressable>
    </Screen>
  )
}

const styles = StyleSheet.create({
  button: {
    minHeight: 56,
    padding: 12,
    backgroundColor: colors.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
})
