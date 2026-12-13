import { NavLink } from 'react-router-dom'

type BottomNavigationProps = {
  active?: 'home' | 'orders' | 'profile'
}

export function BottomNavigation({ active = 'home' }: BottomNavigationProps) {
  const items = [
    { key: 'home', label: 'Home', to: '/home', icon: '/assets/customer/home.svg' },
    { key: 'orders', label: 'Orders', to: '/orders', icon: '/assets/customer/parcel.svg' },
    { key: 'profile', label: 'Profile', to: '/profile', icon: '/assets/customer/user.svg' },
  ] as const

  return (
    <nav className="bottom-navigation" aria-label="Customer navigation">
      {items.map((item) => (
        <NavLink
          key={item.key}
          to={item.to}
          className={`bottom-navigation__item ${active === item.key ? 'bottom-navigation__item--active' : ''}`}
        >
          <img src={item.icon} width="20" height="20" alt="" />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
