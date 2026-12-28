import { useEffect, useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { BRAND } from '../data/touchwoodData';

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Projects', href: '#projects' },
  { label: 'Before & After', href: '#before-after' },
  { label: 'Process', href: '#process' },
  { label: 'Guarantee', href: '#guarantee' },
  { label: 'Reviews', href: '#reviews' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#top" className="brand-link" aria-label="Touchwood home">
            <img
              src="./images/touchwood-mark.png"
              alt="Touchwood monogram"
              className="brand-mark-img"
            />
            <span className="brand-text-wrap">
              <span className="brand-wordmark">{BRAND.name}</span>
              <span className="brand-subline">{BRAND.subtitle}</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-cta-wrap">
            <a href="#book-visit" className="header-visit-btn">
              Free Design Visit
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              id="mobile-menu-open"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer ${drawerOpen ? 'open' : ''}`}
        aria-hidden={!drawerOpen}
      >
        <div className="mobile-drawer-top">
          <a
            href="#top"
            className="brand-link"
            onClick={() => setDrawerOpen(false)}
          >
            <img
              src="./images/touchwood-mark.png"
              alt="Touchwood monogram"
              className="brand-mark-img"
            />
            <span className="brand-text-wrap">
              <span className="brand-wordmark">{BRAND.name}</span>
              <span className="brand-subline">{BRAND.subtitle}</span>
            </span>
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            style={{ display: 'inline-flex' }}
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
        </div>

        <nav className="mobile-drawer-links" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setDrawerOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#book-visit" onClick={() => setDrawerOpen(false)}>
            Book a Free Visit
          </a>
        </nav>

        <div className="mobile-drawer-footer">
          <a href={BRAND.phoneHref} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
            <Phone size={15} /> {BRAND.phoneDisplay} · {BRAND.contactPerson}
          </a>
          <a href={BRAND.emailHref} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
            <Mail size={15} /> {BRAND.email}
          </a>
        </div>
      </div>
    </>
  );
}
