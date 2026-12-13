import { createContext, useContext } from 'react'

export type DeliveryData = {
  pickupAddress: string
  pickupUnit: string
  pickupContact: string
  deliveryAddress: string
  dropoffInstructions: string
  recipientContact: string
  parcelCategory: string
  weight: string
  packageSize: string
  specialInstructions: string
  timing: 'asap' | 'schedule'
  pickupDate: string
  pickupWindow: string
  paymentMethod: 'card' | 'cash'
}

export type DeliveryContextValue = {
  data: DeliveryData
  update: (patch: Partial<DeliveryData>) => void
}

export const DeliveryContext = createContext<DeliveryContextValue | null>(null)

export function useDelivery() {
  const context = useContext(DeliveryContext)

  if (!context) {
    throw new Error('useDelivery must be used inside DeliveryProvider')
  }

  return context
}
