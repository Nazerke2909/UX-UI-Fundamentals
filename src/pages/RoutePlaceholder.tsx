import { MobileShell } from '../components/mobile/MobileShell'
import { TopAppBar } from '../components/mobile/TopAppBar'

type RoutePlaceholderProps = {
  label: string
  topBar?: boolean
  bottomNavigation?: 'home' | 'orders' | 'profile'
}

export function RoutePlaceholder({
  label,
  topBar = false,
  bottomNavigation,
}: RoutePlaceholderProps) {
  return (
    <MobileShell
      topBar={topBar ? <TopAppBar title={label} brand /> : undefined}
      bottomNavigation={bottomNavigation}
      contentClassName="route-placeholder"
    >
      <p>{label}</p>
    </MobileShell>
  )
}
