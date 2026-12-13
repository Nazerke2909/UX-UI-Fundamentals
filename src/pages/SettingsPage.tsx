import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MobileShell } from '../components/mobile/MobileShell'
import { TopAppBar } from '../components/mobile/TopAppBar'
import { Button, Radio, Switch } from '../components/ui/Controls'
import { Modal } from '../components/ui/Feedback'
import './customer-stage4.css'

type ModalKind = 'language' | 'privacy' | 'support' | null

export function SettingsPage() {
  const navigate = useNavigate()
  const [language, setLanguage] = useState('English')
  const [notifications, setNotifications] = useState(true)
  const [modal, setModal] = useState<ModalKind>(null)

  return (
    <MobileShell
      topBar={<TopAppBar title="Your account" brand />}
      bottomNavigation="profile"
      contentClassName="settings-page"
    >
      <div className="settings-page__content">
        <section className="settings-page__intro">
          <h1>Settings</h1>
          <p>Choose how the app works for you.</p>
        </section>

        <section className="settings-section-title">
          <h2>Language</h2>
        </section>
        <section className="settings-language">
          {['English', 'Russian', 'Kazakh'].map((item) => (
            <Radio
              key={item}
              checked={language === item}
              label={item}
              name="language"
              value={item}
              onChange={(value) => {
                setLanguage(value)
                setModal('language')
              }}
            />
          ))}
        </section>

        <section className="settings-section-title">
          <h2>Preferences</h2>
        </section>
        <Switch
          checked={notifications}
          label="Notifications"
          onChange={setNotifications}
        />

        <button
          type="button"
          className="settings-row"
          onClick={() => setModal('privacy')}
        >
          <span className="settings-row__tile">
            <img src="/assets/customer/lock.svg" width="20" height="20" alt="" />
          </span>
          <span className="settings-row__copy">
            <strong>Privacy</strong>
            <small>Manage your information</small>
          </span>
          <img src="/assets/customer/next.svg" width="18" height="18" alt="" />
        </button>

        <button
          type="button"
          className="settings-row"
          onClick={() => setModal('support')}
        >
          <span className="settings-row__tile">
            <img src="/assets/customer/help.svg" width="20" height="20" alt="" />
          </span>
          <span className="settings-row__copy">
            <strong>Support</strong>
            <small>Get help with a delivery</small>
          </span>
          <img src="/assets/customer/next.svg" width="18" height="18" alt="" />
        </button>

        <button
          type="button"
          className="settings-row"
          onClick={() => navigate('/auth')}
        >
          <span className="settings-row__tile">
            <img src="/assets/customer/exit.svg" width="20" height="20" alt="" />
          </span>
          <span className="settings-row__copy">
            <strong>Log out</strong>
          </span>
          <img src="/assets/customer/next.svg" width="18" height="18" alt="" />
        </button>
      </div>

      {modal === 'language' ? (
        <Modal
          title="Preferred language"
          description="The demo interface stays in English. Your language preference is stored for the current prototype session."
          onClose={() => setModal(null)}
        >
          <p className="settings-modal-language">{language}</p>
          <Button onClick={() => setModal(null)}>Done</Button>
        </Modal>
      ) : null}

      {modal === 'privacy' ? (
        <Modal
          title="Privacy"
          description="The demonstration uses fictional contacts and does not send or store personal data."
          onClose={() => setModal(null)}
        >
          <Button onClick={() => setModal(null)}>Done</Button>
        </Modal>
      ) : null}

      {modal === 'support' ? (
        <Modal
          title="Support"
          description="Live help is not connected in this demonstration. Reference order CS-1042 when asking about your delivery."
          onClose={() => setModal(null)}
        >
          <Button onClick={() => setModal(null)}>Done</Button>
        </Modal>
      ) : null}
    </MobileShell>
  )
}
