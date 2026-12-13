type BackButtonProps = {
  onClick: () => void
}

export function BackButton({ onClick }: BackButtonProps) {
  return (
    <button type="button" className="back-button" onClick={onClick} aria-label="Back">
      <img src="/assets/customer/back.svg" width="20" height="20" alt="" />
    </button>
  )
}
