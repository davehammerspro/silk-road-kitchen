import { StyleSheet, View } from 'react-native'
import type { StyleProp, ViewStyle } from 'react-native'
import { BodyText } from '@/components/screen'

export function PhotoPlaceholder({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.photo, style]}>
      <BodyText>Photo</BodyText>
    </View>
  )
}

const styles = StyleSheet.create({
  photo: {
    height: 200,
    backgroundColor: '#EEEEEE',
    borderColor: '#AAAAAA',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
