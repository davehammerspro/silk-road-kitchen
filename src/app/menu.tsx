import { StyleSheet, Text, View } from 'react-native'
import { PhotoPlaceholder } from '@/components/photo-placeholder'
import { BodyText, Screen } from '@/components/screen'
import { colors } from '@/constants/theme'
import { menuItems } from '@/data/menu'
import { formatPrice } from '@/utils/format-price'

const categories = [...new Set(menuItems.map((item) => item.category))]

export default function MenuScreen() {
  return (
    <Screen title="Menu">
      {categories.map((category) => (
        <View key={category} style={styles.category}>
          <Text accessibilityRole="header" style={styles.heading}>{category}</Text>
          {menuItems.filter((item) => item.category === category).map((item) => (
            <View key={item.name} style={styles.row}>
              <PhotoPlaceholder style={styles.thumbnail} />
              <View style={styles.dish}>
                <BodyText>{item.name}</BodyText>
                <BodyText>{formatPrice(item.price)}</BodyText>
              </View>
            </View>
          ))}
        </View>
      ))}
    </Screen>
  )
}

const styles = StyleSheet.create({
  category: {
    gap: 12,
  },
  heading: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  thumbnail: {
    width: 72,
    height: 64,
  },
  dish: {
    flex: 1,
    gap: 4,
  },
})
