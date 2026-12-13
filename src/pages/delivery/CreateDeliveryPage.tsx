import { useNavigate } from 'react-router-dom'
import { BookingScreen } from '../../components/delivery/BookingScreen'
import { Button, Card, InputField } from '../../components/ui/Controls'
import { useDelivery } from '../../state/delivery-context'
import './delivery.css'

export function CreateDeliveryPage() {
  const navigate = useNavigate()
  const { data } = useDelivery()

  return (
    <BookingScreen
      title="Create delivery"
      backTo="/home"
      progressLabel="STEP 1 OF 6 · ADDRESSES"
      progressSegments={1}
      actionArea={
        <Button onClick={() => navigate('/delivery/pickup')}>Continue</Button>
      }
    >
      <section className="booking-page-title">
        <h1>Create a delivery</h1>
        <p>Start with the pickup and destination.</p>
      </section>

      <InputField
        label="Pickup address"
        value={data.pickupAddress}
        readOnly
        onClick={() => navigate('/delivery/pickup')}
      />
      <InputField
        label="Destination address"
        value={data.deliveryAddress}
        readOnly
        onClick={() => navigate('/delivery/dropoff')}
      />

      <Card className="delivery-saved-addresses">
        <div className="delivery-saved-addresses__row">
          <span className="delivery-saved-addresses__tile">
            <img
              src="/assets/customer/booking-pin.svg"
              width="20"
              height="20"
              alt=""
            />
          </span>
          <span className="delivery-saved-addresses__copy">
            <strong>Saved addresses</strong>
            <small>Home and Market Avenue reception</small>
          </span>
          <img
            className="delivery-saved-addresses__next"
            src="/assets/customer/next.svg"
            width="18"
            height="18"
            alt=""
          />
        </div>
        <p>You can edit both addresses before you review the price.</p>
      </Card>
    </BookingScreen>
  )
}
