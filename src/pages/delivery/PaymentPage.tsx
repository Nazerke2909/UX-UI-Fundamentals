import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookingScreen } from '../../components/delivery/BookingScreen'
import { Button, Radio } from '../../components/ui/Controls'
import { useDelivery } from '../../state/delivery-context'
import './delivery.css'

export function PaymentPage() {
  const navigate = useNavigate()
  const { data, update } = useDelivery()
  const [confirming, setConfirming] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    },
    [],
  )

  const confirm = () => {
    setConfirming(true)
    timerRef.current = window.setTimeout(() => {
      navigate('/delivery/confirmed')
    }, 1200)
  }

  return (
    <BookingScreen
      title="Create delivery"
      backTo="/delivery/estimate"
      progressLabel="STEP 6 OF 6 · PAYMENT"
      progressSegments={3}
      actionArea={
        <Button onClick={confirm}>Confirm order · $12.50</Button>
      }
    >
      <section className="booking-page-title">
        <h1>Payment</h1>
        <p>Choose how to pay for this delivery.</p>
      </section>

      <section
        className={`delivery-payment-option ${
          data.paymentMethod === 'card'
            ? 'delivery-payment-option--selected'
            : ''
        }`}
      >
        <Radio
          checked={data.paymentMethod === 'card'}
          label="Bank card ···· 4242"
          name="payment"
          value="card"
          onChange={() => update({ paymentMethod: 'card' })}
        />
        <p>Saved Visa card</p>
      </section>

      <section
        className={`delivery-payment-option ${
          data.paymentMethod === 'cash'
            ? 'delivery-payment-option--selected'
            : ''
        }`}
      >
        <Radio
          checked={data.paymentMethod === 'cash'}
          label="Cash at pickup"
          name="payment"
          value="cash"
          onChange={() => update({ paymentMethod: 'cash' })}
        />
        <p>Pay the courier when they collect your parcel</p>
      </section>

      <section className="booking-page-title">
        <h2>Payment summary</h2>
      </section>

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

      <p className="delivery-receipt-note">
        A receipt is available after payment.
      </p>

      {confirming ? (
        <div className="delivery-payment-loading-backdrop" role="status">
          <div className="delivery-payment-loading">
            <img src="/assets/customer/spin.svg" width="20" height="20" alt="" />
            <span>Confirming order…</span>
          </div>
        </div>
      ) : null}
    </BookingScreen>
  )
}
