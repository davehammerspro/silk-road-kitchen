import type { ReactNode } from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '@/constants/theme'

export function Screen({ title, children, footer }: { title?: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        {title && <ScreenTitle>{title}</ScreenTitle>}
        {children}
      </ScrollView>
      {footer && <View style={styles.footer}>{footer}</View>}
    </SafeAreaView>
  )
}

export function ScreenTitle({ children }: { children: string }) {
  return <Text accessibilityRole="header" style={styles.title}>{children}</Text>
}

export function BodyText({ children }: { children: string }) {
  return <Text style={styles.body}>{children}</Text>
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 24,
    gap: 20,
  },
  footer: { paddingHorizontal: 24, paddingVertical: 12 },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '700',
  },
  body: {
    color: colors.text,
    fontSize: 18,
  },
})
