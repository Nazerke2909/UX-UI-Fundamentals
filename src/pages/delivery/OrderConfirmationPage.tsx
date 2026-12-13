import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookingScreen } from '../../components/delivery/BookingScreen'
import { Button } from '../../components/ui/Controls'
import { Modal } from '../../components/ui/Feedback'
import { useDelivery } from '../../state/delivery-context'
import {
  formatPickupUnit,
  formatPickupWindow,
} from '../../state/delivery-format'
import './delivery.css'

export function OrderConfirmationPage() {
  const navigate = useNavigate()
  const { data } = useDelivery()
  const [showReceipt, setShowReceipt] = useState(false)

  return (
    <BookingScreen
      title="Order CS-1042"
      backTo="/home"
      actionArea={
        <>
          <Button onClick={() => navigate('/delivery/CS-1042/tracking')}>
            Track delivery
          </Button>
          <button
            type="button"
            className="delivery-secondary-action"
            onClick={() => setShowReceipt(true)}
          >
            View receipt
          </button>
        </>
      }
    >
      <section className="delivery-confirmation">
        <div className="delivery-confirmation__emblem">
          <img src="/assets/customer/check.svg" width="40" height="40" alt="" />
        </div>
        <h1>Order confirmed</h1>
        <p>We’ll notify you when a courier is assigned.</p>
      </section>

      <section className="delivery-confirmation__summary">
        <div>
          <span>Order number</span>
          <strong>CS-1042</strong>
        </div>
        <div>
          <span>Pickup window</span>
          <strong>
            {formatPickupWindow(data.pickupDate, data.pickupWindow)}
          </strong>
        </div>
        <div>
          <span>Payment received</span>
          <strong>$12.50</strong>
        </div>
      </section>

      <section className="delivery-confirmation__route">
        <div>
          <span className="delivery-route-row__tile">
            <img src="/assets/customer/booking-pin.svg" width="20" height="20" alt="" />
          </span>
          <span>
            <strong>{data.pickupAddress}</strong>
            <small>Pickup · {formatPickupUnit(data.pickupUnit)}</small>
          </span>
        </div>
        <div>
          <span className="delivery-route-row__tile">
            <img src="/assets/customer/booking-pin.svg" width="20" height="20" alt="" />
          </span>
          <span>
            <strong>{data.deliveryAddress}</strong>
            <small>Drop-off · Reception</small>
          </span>
        </div>
      </section>

      {showReceipt ? (
        <Modal
          title="Order summary"
          description="CS-1042 · $12.50"
          onClose={() => setShowReceipt(false)}
        >
          <p className="delivery-modal-payment">
            {data.paymentMethod === 'card'
              ? 'Bank card ···· 4242'
              : 'Cash at pickup'}
          </p>
          <p className="delivery-modal-note">
            Card payment is collected at booking; cash is collected at pickup.
          </p>
          <Button onClick={() => setShowReceipt(false)}>Done</Button>
        </Modal>
      ) : null}
    </BookingScreen>
  )
}
