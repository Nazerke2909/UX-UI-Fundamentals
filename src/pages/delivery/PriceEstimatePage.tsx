import { useNavigate } from 'react-router-dom'
import { BookingScreen } from '../../components/delivery/BookingScreen'
import { Button, Card } from '../../components/ui/Controls'
import { useDelivery } from '../../state/delivery-context'
import {
  formatParcelSummary,
  formatPickupUnit,
  formatPickupWindow,
} from '../../state/delivery-format'
import './delivery.css'

export function PriceEstimatePage() {
  const navigate = useNavigate()
  const { data } = useDelivery()

  return (
    <BookingScreen
      title="Create delivery"
      backTo="/delivery/time"
      progressLabel="STEP 5 OF 6 · REVIEW"
      progressSegments={3}
      actionArea={
        <Button onClick={() => navigate('/delivery/payment')}>
          Continue to payment
        </Button>
      }
    >
      <section className="booking-page-title">
        <h1>Price estimate</h1>
        <p>Review your route and delivery costs.</p>
      </section>

      <Card className="delivery-route-card">
        <div className="delivery-route-row">
          <span className="delivery-route-row__tile">
            <img src="/assets/customer/booking-pin.svg" width="20" height="20" alt="" />
          </span>
          <span className="delivery-route-row__copy">
            <strong>{data.pickupAddress}</strong>
            <small>Pickup · {formatPickupUnit(data.pickupUnit)}</small>
          </span>
        </div>
        <div className="delivery-route-row">
          <span className="delivery-route-row__tile">
            <img src="/assets/customer/booking-pin.svg" width="20" height="20" alt="" />
          </span>
          <span className="delivery-route-row__copy">
            <strong>{data.deliveryAddress}</strong>
            <small>Drop-off · Reception</small>
          </span>
        </div>
      </Card>

      <Card className="delivery-summary">
        <div className="delivery-summary__row">
          <span>Estimated distance</span>
          <strong>3.8 km</strong>
        </div>
        <div className="delivery-summary__row">
          <span>Parcel</span>
          <strong>
            {formatParcelSummary(
              data.packageSize,
              data.weight,
              data.parcelCategory,
            )}
          </strong>
        </div>
        <div className="delivery-summary__row">
          <span>Pickup window</span>
          <strong>
            {formatPickupWindow(data.pickupDate, data.pickupWindow)}
          </strong>
        </div>
      </Card>

      <section className="delivery-price">
        <div className="delivery-price__row">
          <span>Delivery</span>
          <strong>$10.50</strong>
        </div>
        <div className="delivery-price__row">
          <span>Service fee</span>
          <strong>$2.00</strong>
        </div>
        <div className="delivery-price__total">
          <span>Total</span>
          <strong>$12.50</strong>
        </div>
      </section>
    </BookingScreen>
  )
}
