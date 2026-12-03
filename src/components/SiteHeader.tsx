type SiteHeaderProps = {
  navItems: {
    label: string
    href: string
  }[]
}

export function SiteHeader({ navItems }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <a className="brand-mark" href="#home" aria-label="Rebuilding Us Au-Stellar Life home">
        <span>Rebuilding Us</span>
        <small>Au-Stellar Life</small>
      </a>

      <nav className="site-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
