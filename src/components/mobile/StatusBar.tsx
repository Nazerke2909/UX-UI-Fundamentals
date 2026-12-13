type StatusBarProps = {
  appearance?: 'light' | 'dark'
}

export function StatusBar({ appearance = 'light' }: StatusBarProps) {
  return (
    <div className={`status-bar status-bar--${appearance}`} aria-label="Device status">
      <span className="status-bar__time">9:41</span>
      <img
        className="status-bar__indicators"
        src={
          appearance === 'dark'
            ? '/assets/customer/splash-status-icons.svg'
            : '/assets/customer/status-icons.svg'
        }
        width="51"
        height="23"
        aria-hidden="true"
        alt=""
      />
    </div>
  )
}
