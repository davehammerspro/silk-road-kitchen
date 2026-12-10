import { Pressable, StyleSheet, Text } from 'react-native'
import { colors } from '@/constants/theme'

export function OrderButton({ label, onPress, disabled = false }: { label: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled}
      accessibilityState={{ disabled }} style={[styles.button, disabled && styles.disabled]}>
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
  disabled: { opacity: 0.6 },
  label: { color: colors.white, fontSize: 18, fontWeight: '700', textAlign: 'center' },
})
