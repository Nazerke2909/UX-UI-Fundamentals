import type { ReactNode } from 'react'
import { BottomNavigation } from './BottomNavigation'
import { StatusBar } from './StatusBar'
import { SystemGestureArea } from './SystemGestureArea'
import './MobileShell.css'

type MobileShellProps = {
  children: ReactNode
  topBar?: ReactNode
  bottomNavigation?: 'home' | 'orders' | 'profile'
  actionArea?: ReactNode
  appearance?: 'light' | 'dark'
  contentClassName?: string
}

export function MobileShell({
  children,
  topBar,
  bottomNavigation,
  actionArea,
  appearance = 'light',
  contentClassName = '',
}: MobileShellProps) {
  return (
    <div className={`mobile-shell mobile-shell--${appearance}`}>
      <StatusBar appearance={appearance} />
      {topBar}
      <main className={`mobile-shell__body ${contentClassName}`}>{children}</main>
      {actionArea ? <div className="mobile-shell__actions">{actionArea}</div> : null}
      {bottomNavigation ? <BottomNavigation active={bottomNavigation} /> : null}
      <SystemGestureArea appearance={appearance} />
    </div>
  )
}
