import type { ReactNode } from 'react'

type TopAppBarProps = {
  title: string
  leading?: ReactNode
  trailing?: ReactNode
  brand?: boolean
}

export function TopAppBar({
  title,
  leading,
  trailing,
  brand = false,
}: TopAppBarProps) {
  return (
    <header className="top-app-bar">
      {leading ??
        (brand ? (
          <img
            className="top-app-bar__brand-mark"
            src="/assets/customer/home-courier-mark.svg"
            width="32"
            height="32"
            alt=""
          />
        ) : null)}
      <span className="top-app-bar__title">{title}</span>
      {trailing}
    </header>
  )
}
