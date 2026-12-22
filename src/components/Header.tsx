import { navigate, usePath } from '../lib/router'

const NAV = [
  { label: 'CLOTHING', href: '/' },
  { label: 'ACCESSORY', href: '/accessory' },
  { label: 'JOURNAL', href: '/journal' },
  { label: 'ABOUT', href: '/about' },
]

export default function Header() {
  const path = usePath()
  const isActive = (href: string) =>
    href === '/' ? path === '/' || path.startsWith('/item') : path.startsWith(href)

  return (
    <header className="header">
      <a className="logo" href="/" onClick={(e) => { e.preventDefault(); navigate('/') }}>
        ORZR
      </a>
      <nav className="nav">
        {NAV.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={isActive(item.href) ? 'nav-item is-active' : 'nav-item'}
            onClick={(e) => {
              e.preventDefault()
              navigate(item.href)
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="header-right">
        <button className="nav-item" type="button">
          SEARCH
        </button>
        <button className="nav-item menu-button" type="button">
          MENU
          <span className="hamburger" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      </div>
    </header>
  )
}
