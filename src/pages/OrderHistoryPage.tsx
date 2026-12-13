import { useNavigate } from 'react-router-dom'
import { MobileShell } from '../components/mobile/MobileShell'
import { TopAppBar } from '../components/mobile/TopAppBar'
import { Card, Tabs } from '../components/ui/Controls'
import { StatusBadge } from '../components/ui/Feedback'
import './customer-stage4.css'

export function OrderHistoryPage() {
  const navigate = useNavigate()

  return (
    <MobileShell
      topBar={<TopAppBar title="Your deliveries" brand />}
      bottomNavigation="orders"
      contentClassName="history-page"
    >
      <div className="history-page__content">
        <section className="history-page__intro">
          <h1>Order history</h1>
          <p>Track receipts and repeat past deliveries.</p>
        </section>

        <Tabs
          items={['Past orders', 'Active']}
          active="Past orders"
          onChange={() => undefined}
        />

        <Card className="history-card">
          <div className="history-card__heading">
            <strong>CS-1031</strong>
            <StatusBadge status="Delivered" />
          </div>
          <p>7 Oak Road → 21 Union Square</p>
          <div className="history-card__meta">
            <span>June 17</span>
            <strong>$9.20</strong>
          </div>
          <button type="button" onClick={() => navigate('/delivery/new')}>
            Repeat Order ›
          </button>
        </Card>

        <Card className="history-card">
          <div className="history-card__heading">
            <strong>CS-1018</strong>
            <StatusBadge status="Delivered" />
          </div>
          <p>18 Willow St → 52 Market Ave</p>
          <div className="history-card__meta">
            <span>June 13</span>
            <strong>$12.50</strong>
          </div>
          <button type="button" onClick={() => navigate('/delivery/new')}>
            Repeat Order ›
          </button>
        </Card>

        <Card className="history-card">
          <div className="history-card__heading">
            <strong>CS-1004</strong>
            <StatusBadge status="Cancelled" />
          </div>
          <p>26 Main St → 48 River Road</p>
          <div className="history-card__meta">
            <span>June 9</span>
            <strong>$0.00</strong>
          </div>
          <button type="button" onClick={() => navigate('/delivery/new')}>
            Repeat Order ›
          </button>
        </Card>
      </div>
    </MobileShell>
  )
}
