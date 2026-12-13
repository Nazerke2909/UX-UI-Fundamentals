import { useNavigate } from 'react-router-dom'
import { MobileShell } from '../components/mobile/MobileShell'
import { Button } from '../components/ui/Controls'
import './SplashPage.css'

export function SplashPage() {
  const navigate = useNavigate()

  return (
    <MobileShell appearance="dark" contentClassName="splash-page">
      <div className="splash-page__content">
        <section className="splash-page__lockup">
          <div className="splash-page__mark">
            <img
              src="/assets/customer/splash-courier-mark.svg"
              width="108"
              height="108"
              alt=""
            />
          </div>
          <h1>
            Courier Service
            <br />
            Platform
          </h1>
          <p>Your delivery, made simple.</p>
          <div className="splash-page__route" aria-hidden="true">
            <img src="/assets/customer/pin.svg" width="24" height="24" alt="" />
            <img
              src="/assets/customer/dotted-route.svg"
              width="88"
              height="14"
              alt=""
            />
            <img
              src="/assets/customer/splash-parcel.svg"
              width="24"
              height="24"
              alt=""
            />
          </div>
        </section>
        <div className="splash-page__action">
          <Button onClick={() => navigate('/auth')}>Get started</Button>
        </div>
        <button
          type="button"
          className="splash-page__login"
          onClick={() => navigate('/auth')}
        >
          Already have an account? Log in
        </button>
      </div>
    </MobileShell>
  )
}
