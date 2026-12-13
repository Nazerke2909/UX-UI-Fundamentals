type SystemGestureAreaProps = {
  appearance?: 'light' | 'dark'
}

export function SystemGestureArea({ appearance = 'light' }: SystemGestureAreaProps) {
  return (
    <div className={`gesture-area gesture-area--${appearance}`} aria-hidden="true">
      <span className="gesture-area__indicator" />
    </div>
  )
}
