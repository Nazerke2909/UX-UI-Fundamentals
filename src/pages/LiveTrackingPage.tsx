import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookingScreen } from '../components/delivery/BookingScreen'
import { Button } from '../components/ui/Controls'
import { Modal, StatusBadge } from '../components/ui/Feedback'
import './customer-stage4.css'

type ModalKind = 'details' | 'contact' | null

export function LiveTrackingPage() {
  const navigate = useNavigate()
  const [modal, setModal] = useState<ModalKind>(null)

  return (
    <BookingScreen
      title="Order CS-1042"
      backTo="/delivery/confirmed"
      actionArea={
        <Button onClick={() => setModal('details')}>View tracking details</Button>
      }
    >
      <section className="tracking-headline">
        <h1>Live tracking</h1>
        <StatusBadge status="In transit" />
      </section>

      <div className="tracking-map">
        <img
          src="/assets/customer/tracking-map.svg"
          width="477.647"
          height="232"
          alt=""
        />
        <span className="tracking-map__label tracking-map__label--market">
          Market Ave
        </span>
        <span className="tracking-map__label tracking-map__label--willow">
          Willow St
        </span>
        <span className="tracking-map__label tracking-map__label--park">
          Oak Park
        </span>
        <span className="tracking-map__label tracking-map__label--demo">
          Demo map
        </span>
      </div>

      <div className="tracking-legend">
        <span>
          <img src="/assets/customer/pickup-symbol.svg" width="10" height="10" alt="" />
          Pickup
        </span>
        <span>
          <img src="/assets/customer/courier-symbol.svg" width="10" height="10" alt="" />
          Courier
        </span>
        <span>
          <img
            src="/assets/customer/destination-symbol.svg"
            width="10"
            height="10"
            alt=""
          />
          Destination
        </span>
      </div>

      <section className="tracking-arrival">
        <div className="tracking-arrival__heading">
          <span>Estimated arrival</span>
          <strong>Today by 17:00</strong>
        </div>
        <button
          type="button"
          className="tracking-courier"
          onClick={() => setModal('contact')}
        >
          <span className="tracking-courier__tile">
            <img src="/assets/customer/profile-user.svg" width="20" height="20" alt="" />
          </span>
          <span className="tracking-courier__copy">
            <strong>Rafael Costa</strong>
            <small>Your courier · Updated 15:12</small>
          </span>
          <img src="/assets/customer/phone.svg" width="18" height="18" alt="" />
        </button>
      </section>

      <section className="tracking-timeline">
        <h2>Delivery timeline</h2>
        <div className="tracking-event">
          <img src="/assets/customer/tracking-check.svg" width="16" height="16" alt="" />
          <strong>Courier assigned</strong>
          <span>14:10</span>
        </div>
        <div className="tracking-event">
          <img src="/assets/customer/tracking-check.svg" width="16" height="16" alt="" />
          <strong>Parcel picked up</strong>
          <span>14:48</span>
        </div>
        <div className="tracking-event">
          <img src="/assets/customer/clock.svg" width="16" height="16" alt="" />
          <strong>In transit</strong>
          <span>15:12</span>
        </div>
        <div className="tracking-event">
          <img src="/assets/customer/tracking-pin.svg" width="16" height="16" alt="" />
          <strong>Delivery expected</strong>
          <span>By 17:00</span>
        </div>
      </section>

      {modal === 'details' ? (
        <Modal
          title="Tracking details"
          description="Order CS-1042 · 18 Willow Street → 52 Market Avenue"
          onClose={() => setModal(null)}
        >
          <p className="tracking-modal-status">Pending</p>
          <p className="tracking-modal-note">
            Use the demo update to advance the order to the handoff.
          </p>
          <Button onClick={() => navigate('/delivery/CS-1042/completed')}>
            Simulate delivery complete
          </Button>
          <Button variant="secondary" onClick={() => setModal(null)}>
            Back to live tracking
          </Button>
        </Modal>
      ) : null}

      {modal === 'contact' ? (
        <Modal
          title="Contact courier"
          description="Rafael Costa · Order CS-1042"
          onClose={() => setModal(null)}
        >
          <p className="tracking-modal-note">
            This demonstration does not call or message a courier.
          </p>
          <Button onClick={() => setModal(null)}>Back to tracking</Button>
        </Modal>
      ) : null}
    </BookingScreen>
  )
}
