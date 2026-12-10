import { useRouter } from 'expo-router'
import { BodyText, Screen } from '@/components/screen'
import { OrderButton } from '@/components/order-button'

export default function PreOrderScreen() {
  const router = useRouter()

  return (
    <Screen title="Pre-order">
      <BodyText>Coming soon</BodyText>
      <OrderButton label="← Back" onPress={() => router.dismissTo('/menu')} />
    </Screen>
  )
}
