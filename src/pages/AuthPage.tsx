import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { MobileShell } from '../components/mobile/MobileShell'
import { Button, InputField, Tabs } from '../components/ui/Controls'
import { Modal } from '../components/ui/Feedback'
import './AuthPage.css'

type ModalKind =
  | 'demo-sign-in'
  | 'demo-password'
  | 'reset-password'
  | 'create-account'
  | null

export function AuthPage() {
  const navigate = useNavigate()
  const [emailOrPhone, setEmailOrPhone] = useState('maya@example.com')
  const [password, setPassword] = useState('demo-password')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [modal, setModal] = useState<ModalKind>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextEmailError = emailOrPhone.trim() ? '' : 'Enter your email or phone.'
    const nextPasswordError = password.trim() ? '' : 'Enter your password.'
    setEmailError(nextEmailError)
    setPasswordError(nextPasswordError)

    if (!nextEmailError && !nextPasswordError) {
      navigate('/home')
    }
  }

  return (
    <MobileShell contentClassName="auth-page">
      <div className="auth-page__content">
        <section className="auth-page__welcome">
          <img
            src="/assets/customer/auth-courier-mark.svg"
            width="52"
            height="52"
            alt=""
          />
          <h1>Welcome back</h1>
          <p>Send, pay for, and track your deliveries.</p>
        </section>

        <Tabs
          items={['Log in', 'Sign up']}
          active="Log in"
          onChange={(item) => {
            if (item === 'Sign up') {
              setModal('create-account')
            }
          }}
        />

        <form className="auth-page__form" onSubmit={handleSubmit} noValidate>
          <InputField
            label="Email or phone"
            value={emailOrPhone}
            state={emailOrPhone ? 'filled' : 'default'}
            error={emailError}
            autoComplete="username"
            onClick={() => setModal('demo-sign-in')}
            onChange={(event) => {
              setEmailOrPhone(event.target.value)
              setEmailError('')
            }}
          />
          <InputField
            label="Password"
            type="password"
            value={password}
            state={password ? 'filled' : 'default'}
            error={passwordError}
            autoComplete="current-password"
            onClick={() => setModal('demo-password')}
            onChange={(event) => {
              setPassword(event.target.value)
              setPasswordError('')
            }}
          />
          <button
            type="button"
            className="auth-page__forgot"
            onClick={() => setModal('reset-password')}
          >
            Forgot password?
          </button>
          <Button type="submit">Log in</Button>
          <Button type="button" variant="secondary" onClick={() => setModal('create-account')}>
            Create an account
          </Button>
        </form>
      </div>

      {modal === 'demo-sign-in' ? (
        <Modal
          title="Demo sign-in"
          description="Choose a sample credential."
          onClose={() => setModal(null)}
        >
          <Button
            variant="secondary"
            onClick={() => {
              setEmailOrPhone('maya@example.com')
              setModal(null)
            }}
          >
            Use demo email
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setEmailOrPhone('(555) 010-0118')
              setModal(null)
            }}
          >
            Use demo phone
          </Button>
          <Button variant="secondary" onClick={() => setModal(null)}>
            Cancel
          </Button>
        </Modal>
      ) : null}

      {modal === 'demo-password' ? (
        <Modal
          title="Demo password"
          description="This is a preset password for presentation only."
          onClose={() => setModal(null)}
        >
          <Button
            variant="secondary"
            onClick={() => {
              setPassword('demo-password')
              setModal(null)
            }}
          >
            Use demo password
          </Button>
          <Button variant="secondary" onClick={() => setModal(null)}>
            Cancel
          </Button>
        </Modal>
      ) : null}

      {modal === 'reset-password' ? (
        <Modal
          title="Reset password"
          description="In the live app, reset instructions would be sent to your email or phone. No message is sent from the demo."
          onClose={() => setModal(null)}
        >
          <Button onClick={() => setModal(null)}>Back to login</Button>
        </Modal>
      ) : null}

      {modal === 'create-account' ? (
        <Modal
          title="Create an account"
          description="Preview registration with a fictional customer account."
          onClose={() => setModal(null)}
        >
          <Button onClick={() => navigate('/home')}>Continue as Maya</Button>
          <Button variant="secondary" onClick={() => setModal(null)}>
            Back to login
          </Button>
        </Modal>
      ) : null}
    </MobileShell>
  )
}
