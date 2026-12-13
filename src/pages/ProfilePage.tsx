import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MobileShell } from '../components/mobile/MobileShell'
import { TopAppBar } from '../components/mobile/TopAppBar'
import { Button } from '../components/ui/Controls'
import { Modal } from '../components/ui/Feedback'
import './customer-stage4.css'

type ModalKind = 'addresses' | 'payments' | null

export function ProfilePage() {
  const navigate = useNavigate()
  const [modal, setModal] = useState<ModalKind>(null)

  return (
    <MobileShell
      topBar={<TopAppBar title="Your account" brand />}
      bottomNavigation="profile"
      contentClassName="profile-page"
    >
      <div className="profile-page__content">
        <section className="profile-page__intro">
          <h1>Your profile</h1>
          <p>Manage account and delivery preferences.</p>
        </section>

        <section className="profile-account">
          <span className="profile-row__tile">
            <img src="/assets/customer/profile-user.svg" width="20" height="20" alt="" />
          </span>
          <span className="profile-row__copy">
            <strong>Maya Chen</strong>
            <small>maya@example.com · (555) 010-0118</small>
          </span>
          <img src="/assets/customer/next.svg" width="18" height="18" alt="" />
        </section>

        <section className="profile-section-title">
          <h2>Saved addresses</h2>
          <button type="button" onClick={() => setModal('addresses')}>
            Edit
          </button>
        </section>

        <button
          type="button"
          className="profile-row"
          onClick={() => setModal('addresses')}
        >
          <span className="profile-row__tile">
            <img src="/assets/customer/booking-pin.svg" width="20" height="20" alt="" />
          </span>
          <span className="profile-row__copy">
            <strong>Home</strong>
            <small>18 Willow Street · Unit 2B</small>
          </span>
          <img src="/assets/customer/next.svg" width="18" height="18" alt="" />
        </button>

        <button
          type="button"
          className="profile-row"
          onClick={() => setModal('addresses')}
        >
          <span className="profile-row__tile">
            <img src="/assets/customer/booking-pin.svg" width="20" height="20" alt="" />
          </span>
          <span className="profile-row__copy">
            <strong>Market Avenue reception</strong>
            <small>52 Market Avenue</small>
          </span>
          <img src="/assets/customer/next.svg" width="18" height="18" alt="" />
        </button>

        <section className="profile-section-title">
          <h2>Payment methods</h2>
          <button type="button" onClick={() => setModal('payments')}>
            Manage
          </button>
        </section>

        <button
          type="button"
          className="profile-row"
          onClick={() => setModal('payments')}
        >
          <span className="profile-row__tile">
            <img src="/assets/customer/card.svg" width="20" height="20" alt="" />
          </span>
          <span className="profile-row__copy">
            <strong>Visa ending in 4242</strong>
            <small>Default payment method</small>
          </span>
          <img src="/assets/customer/next.svg" width="18" height="18" alt="" />
        </button>

        <button
          type="button"
          className="profile-row"
          onClick={() => navigate('/settings')}
        >
          <span className="profile-row__tile">
            <img src="/assets/customer/globe.svg" width="20" height="20" alt="" />
          </span>
          <span className="profile-row__copy">
            <strong>Settings</strong>
            <small>Language, privacy and notifications</small>
          </span>
          <img src="/assets/customer/next.svg" width="18" height="18" alt="" />
        </button>
      </div>

      {modal === 'addresses' ? (
        <Modal
          title="Saved addresses"
          description={'Home · 18 Willow Street, Unit 2B\nMarket Avenue reception · 52 Market Avenue'}
          onClose={() => setModal(null)}
        >
          <Button onClick={() => setModal(null)}>Done</Button>
        </Modal>
      ) : null}

      {modal === 'payments' ? (
        <Modal
          title="Payment methods"
          description="Visa ending in 4242 is the default payment method in this demo."
          onClose={() => setModal(null)}
        >
          <Button onClick={() => setModal(null)}>Done</Button>
        </Modal>
      ) : null}
    </MobileShell>
  )
}
