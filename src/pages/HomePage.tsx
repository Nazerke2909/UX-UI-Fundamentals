import { useNavigate } from 'react-router-dom'
import { MobileShell } from '../components/mobile/MobileShell'
import { TopAppBar } from '../components/mobile/TopAppBar'
import { Button, Card } from '../components/ui/Controls'
import { StatusBadge } from '../components/ui/Feedback'
import './HomePage.css'

export function HomePage() {
  const navigate = useNavigate()

  return (
    <MobileShell
      topBar={
        <TopAppBar
          title="Courier Service"
          brand
          trailing={
            <img
              src="/assets/customer/bell.svg"
              width="20"
              height="20"
              alt=""
            />
          }
        />
      }
      bottomNavigation="home"
      contentClassName="home-page"
    >
      <div className="home-page__content">
        <section className="home-page__intro">
          <h1>Good afternoon, Maya</h1>
          <p>Downtown · Current pickup area</p>
        </section>

        <Card className="home-page__create">
          <span className="home-page__eyebrow">ON-DEMAND COURIER</span>
          <h2>Send a parcel</h2>
          <p>Book a pickup and know the price before you pay.</p>
          <Button onClick={() => navigate('/delivery/new')}>
            +&nbsp;&nbsp;Create Delivery
          </Button>
        </Card>

        <section className="home-page__section-title">
          <h2>Active order</h2>
        </section>

        <section className="home-page__active-order">
          <div className="home-page__active-order-heading">
            <h2>CS-1042</h2>
            <StatusBadge status="In transit" />
          </div>
          <p>18 Willow St → 52 Market Ave</p>
          <span>Expected by 17:00 · Track order</span>
        </section>

        <section className="home-page__section-title home-page__section-title--link">
          <h2>Recent orders</h2>
          <button type="button" onClick={() => navigate('/orders')}>
            View all
          </button>
        </section>

        <button
          type="button"
          className="home-page__recent-order"
          onClick={() => navigate('/orders')}
        >
          <span className="home-page__recent-order-icon">
            <img
              src="/assets/customer/parcel-card.svg"
              width="20"
              height="20"
              alt=""
            />
          </span>
          <span className="home-page__recent-order-copy">
            <strong>Delivery CS-1031</strong>
            <small>Delivered yesterday · $9.20</small>
          </span>
          <img
            src="/assets/customer/next.svg"
            width="18"
            height="18"
            alt=""
          />
        </button>
      </div>
    </MobileShell>
  )
}
