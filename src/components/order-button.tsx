import { Pressable, StyleSheet, Text } from 'react-native'
import { colors } from '@/constants/theme'

export function OrderButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.button}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    minHeight: 56,
    justifyContent: 'center',
    backgroundColor: colors.terracotta,
    padding: 12,
  },
  label: { color: colors.white, fontSize: 18, fontWeight: '700', textAlign: 'center' },
})
