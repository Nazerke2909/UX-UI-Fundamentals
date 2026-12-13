import { useEffect } from 'react'
import type { ReactNode } from 'react'
import './ui.css'

type StatusBadgeProps = {
  status:
    | 'Pending'
    | 'Accepted'
    | 'In Progress'
    | 'Completed'
    | 'Cancelled'
    | 'Online'
    | 'Offline'
    | 'Busy'
    | 'In transit'
    | 'Delivered'
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const cancelled = status === 'Cancelled' || status === 'Offline'
  const completed =
    status === 'Completed' || status === 'Online' || status === 'Delivered'
  const icon =
    status === 'In transit'
      ? '/assets/customer/route.svg'
      : cancelled
        ? '/assets/customer/close.svg'
        : completed
          ? '/assets/customer/delivered-check.svg'
          : null
  const symbol = cancelled ? '×' : completed ? '✓' : '◉'

  return (
    <span className={`ui-status-badge ${cancelled ? 'ui-status-badge--cancelled' : ''}`}>
      {icon ? (
        <img
          className="ui-status-badge__icon"
          src={icon}
          width="20"
          height="20"
          alt=""
        />
      ) : (
        <span aria-hidden="true">{symbol}</span>
      )}
      {status}
    </span>
  )
}

type ModalProps = {
  title: string
  description?: string
  children: ReactNode
  onClose: () => void
}

export function Modal({ title, description, children, onClose }: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="ui-modal-backdrop" onMouseDown={onClose}>
      <section
        className="ui-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ui-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <h2 id="ui-modal-title">{title}</h2>
        {description ? <p>{description}</p> : null}
        <div className="ui-modal__content">{children}</div>
      </section>
    </div>
  )
}

type ToastProps = {
  message: string
  tone?: 'success' | 'error'
}

export function Toast({ message, tone = 'success' }: ToastProps) {
  return (
    <div className={`ui-toast ui-toast--${tone}`} role="status">
      {message}
    </div>
  )
}

type FeedbackStateProps = {
  variant: 'loading' | 'empty' | 'error' | 'success'
  title: string
  description: string
  action?: ReactNode
}

export function FeedbackState({
  variant,
  title,
  description,
  action,
}: FeedbackStateProps) {
  return (
    <section className={`ui-feedback-state ui-feedback-state--${variant}`}>
      <span className="ui-feedback-state__symbol" aria-hidden="true">
        {variant === 'loading'
          ? '…'
          : variant === 'empty'
            ? '○'
            : variant === 'error'
              ? '!'
              : '✓'}
      </span>
      <h2>{title}</h2>
      <p>{description}</p>
      {action}
    </section>
  )
}
