import { useState } from "react"
import { Link, NavLink, Outlet } from "react-router-dom"
import { nav, site } from "../content/site"

const year = new Date().getFullYear()

const linkClass = ({ isActive }) =>
  `text-sm tracking-wide ${isActive ? "text-gold" : "text-cream/80 hover:text-cream"}`

export default function Layout() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <div className="min-h-screen bg-ink text-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
          <Link to="/" className="font-serif text-lg tracking-[0.18em]" onClick={close}>
            {site.name}
          </Link>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {nav.map((item) =>
              item.children ? (
                <div key={item.label} className="group relative">
                  <NavLink to={item.href} className={linkClass}>
                    {item.label}
                  </NavLink>
                  <div className="invisible absolute left-0 top-full z-20 w-64 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="border border-line bg-panel p-2 shadow-xl">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.href}
                          to={child.href}
                          className="block px-3 py-2 text-sm text-cream/85 hover:bg-panel-2 hover:text-cream"
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={item.href} to={item.href} className={linkClass}>
                  {item.label}
                </NavLink>
              ),
            )}
            <Link
              to="/contact"
              className="bg-gold px-4 py-2 text-sm font-semibold text-ink hover:bg-cream"
            >
              Discuss a matter
            </Link>
          </nav>
          <button
            type="button"
            className="border border-line px-3 py-2 text-sm lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" className="border-t border-line px-5 py-4 lg:hidden" aria-label="Mobile">
            {nav.flatMap((item) =>
              item.children
                ? item.children.map((child) => (
                    <NavLink
                      key={child.href}
                      to={child.href}
                      onClick={close}
                      className="block py-2 text-sm text-cream/85"
                    >
                      {child.label}
                    </NavLink>
                  ))
                : [
                    <NavLink key={item.href} to={item.href} onClick={close} className="block py-2 text-sm">
                      {item.label}
                    </NavLink>,
                  ],
            )}
            <Link to="/contact" onClick={close} className="mt-3 inline-block bg-gold px-4 py-2 text-sm font-semibold text-ink">
              Discuss a matter
            </Link>
          </nav>
        )}
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
          <div>
            <p className="font-serif text-lg tracking-[0.16em]">{site.name}</p>
            <p className="mt-3 text-sm leading-6 text-mist">
              Government liaisoning, institutional coordination, and organisational support.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-gold">Visit</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/services" className="hover:text-gold">Services</Link></li>
              <li><Link to="/process" className="hover:text-gold">Process</Link></li>
              <li><Link to="/updates" className="hover:text-gold">Insights</Link></li>
              <li><Link to="/faq" className="hover:text-gold">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-gold">Legal</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/privacy" className="hover:text-gold">Privacy</Link></li>
              <li><Link to="/terms" className="hover:text-gold">Terms</Link></li>
              <li><Link to="/founder" className="hover:text-gold">Founder</Link></li>
              <li><Link to="/media" className="hover:text-gold">Media</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-gold">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-mist">
              <li><a className="hover:text-gold" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>{site.phone}</li>
              <li>{site.locations}</li>
              <li>{site.response}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-6 text-xs leading-5 text-mist">
            <p>{site.disclaimer}</p>
            <p className="mt-3">© {year} {site.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
