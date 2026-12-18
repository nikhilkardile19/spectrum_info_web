import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { nav, company, img } from '../data/site.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const overHero = pathname === '/' && !scrolled && !open;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header ${overHero ? 'header--clear' : 'header--solid'}`}>
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label="Spectrum Infrastructure home">
          <img src={img(overHero ? 'brand/logo-h-white.png' : 'brand/logo-h.png')} alt="Spectrum Infrastructure" />
        </Link>

        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Main">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className="nav__link">
              {n.label}
            </NavLink>
          ))}
          <a className="btn btn--accent nav__cta" href={`tel:${company.phones[0].replace(/-/g, '')}`}>
            <Phone size={16} /> {company.phones[0]}
          </a>
        </nav>

        <button className="header__toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
