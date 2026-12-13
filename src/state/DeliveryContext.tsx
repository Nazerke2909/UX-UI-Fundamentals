import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { DeliveryContext } from './delivery-context'
import type { DeliveryData } from './delivery-context'

const initialDeliveryData: DeliveryData = {
  pickupAddress: '18 Willow Street',
  pickupUnit: 'Unit 2B · Use the side entrance',
  pickupContact: 'Maya Chen · (555) 010-0118',
  deliveryAddress: '52 Market Avenue',
  dropoffInstructions: 'Leave with reception only',
  recipientContact: 'Jordan Lee · (555) 010-0152',
  parcelCategory: 'Books & documents',
  weight: '1.2 kg',
  packageSize: 'Small · Fits in a courier bag',
  specialInstructions: 'Keep dry · Do not bend',
  timing: 'schedule',
  pickupDate: 'Today · June 18',
  pickupWindow: '14:00–16:00',
  paymentMethod: 'card',
}

export function DeliveryProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(initialDeliveryData)

  const value = useMemo(
    () => ({
      data,
      update: (patch: Partial<DeliveryData>) =>
        setData((current) => ({ ...current, ...patch })),
    }),
    [data],
  )

  return (
    <DeliveryContext.Provider value={value}>{children}</DeliveryContext.Provider>
  )
}
