import { useId, useState } from 'react'
import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from 'react'
import './ui.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
  loading?: boolean
}

export function Button({
  variant = 'primary',
  loading = false,
  disabled,
  children,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`ui-button ui-button--${variant} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Processing...' : children}
    </button>
  )
}

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  helperText?: string
  error?: string
  state?: 'default' | 'focus' | 'error' | 'filled'
}

export function InputField({
  label,
  helperText,
  error,
  state = 'default',
  id,
  ...inputProps
}: InputFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const resolvedState = error ? 'error' : state

  return (
    <div className="ui-field">
      <label className="ui-field__label" htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        className={`ui-field__control ui-field__control--${resolvedState}`}
        aria-invalid={Boolean(error)}
        aria-describedby={helperText || error ? `${inputId}-helper` : undefined}
        {...inputProps}
      />
      {helperText || error ? (
        <span
          id={`${inputId}-helper`}
          className={`ui-field__helper ${error ? 'ui-field__helper--error' : ''}`}
        >
          {error ?? helperText}
        </span>
      ) : null}
    </div>
  )
}

type SearchFieldProps = InputHTMLAttributes<HTMLInputElement>

export function SearchField(props: SearchFieldProps) {
  return (
    <div className="ui-search">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6" />
        <path d="m16 16 4 4" />
      </svg>
      <input className="ui-search__control" {...props} />
    </div>
  )
}

type DropdownProps = {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
  onOpen?: () => void
}

export function Dropdown({
  label,
  value,
  options,
  onChange,
  onOpen,
}: DropdownProps) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <div className="ui-dropdown">
      <span className="ui-field__label">{label}</span>
      <button
        type="button"
        className="ui-dropdown__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (onOpen) {
            onOpen()
          } else {
            setOpen((current) => !current)
          }
        }}
      >
        <span>{value}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m7 10 5 5 5-5" />
        </svg>
      </button>
      {open ? (
        <div id={id} className="ui-dropdown__menu" role="listbox">
          {options.map((option) => (
            <button
              type="button"
              key={option}
              role="option"
              aria-selected={option === value}
              onClick={() => {
                onChange(option)
                setOpen(false)
              }}
            >
              {option}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

type ProgressIndicatorProps = {
  label: string
  completedSegments: number
}

export function ProgressIndicator({
  label,
  completedSegments,
}: ProgressIndicatorProps) {
  return (
    <div className="ui-progress">
      <p>{label}</p>
      <div className="ui-progress__track" aria-hidden="true">
        {[0, 1, 2].map((segment) => (
          <span
            key={segment}
            className={
              segment < completedSegments ? 'ui-progress__segment--complete' : ''
            }
          />
        ))}
      </div>
    </div>
  )
}

type CheckboxProps = {
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}

export function Checkbox({ checked, label, onChange }: CheckboxProps) {
  return (
    <label className="ui-choice">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="ui-choice__mark ui-choice__mark--checkbox">
        {checked ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5 12 4 4L19 6" />
          </svg>
        ) : null}
      </span>
      <span>{label}</span>
    </label>
  )
}

type RadioProps = {
  checked: boolean
  label: string
  name: string
  value: string
  onChange: (value: string) => void
}

export function Radio({ checked, label, name, value, onChange }: RadioProps) {
  return (
    <label className="ui-choice">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
      />
      <span className="ui-choice__mark ui-choice__mark--radio">
        {checked ? <span /> : null}
      </span>
      <span>{label}</span>
    </label>
  )
}

type SwitchProps = {
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}

export function Switch({ checked, label, onChange }: SwitchProps) {
  return (
    <label className="ui-switch">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="ui-switch__track">
        <span />
      </span>
      <span>{label}</span>
    </label>
  )
}

type TabsProps = {
  items: string[]
  active: string
  onChange: (item: string) => void
}

export function Tabs({ items, active, onChange }: TabsProps) {
  return (
    <div className="ui-tabs" role="tablist">
      {items.map((item) => (
        <button
          type="button"
          role="tab"
          aria-selected={item === active}
          className={`ui-tabs__item ${item === active ? 'ui-tabs__item--active' : ''}`}
          key={item}
          onClick={() => onChange(item)}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

type CardProps = {
  children: ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProps) {
  return <div className={`ui-card ${className}`}>{children}</div>
}
