import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { company, nav, img } from '../data/site.js';
import { categories } from '../data/projects.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={img('brand/logo-white.png')} alt="Spectrum Infrastructure" className="footer__logo" />
          <p>Government contractors, builders and construction management consultants since {company.founded}.</p>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            {nav.slice(1).map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Sectors</h4>
          <ul>
            {categories.slice(0, 6).map((c) => (
              <li key={c.id}>
                <Link to={`/projects?category=${c.id}`}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Reach us</h4>
          <ul className="footer__contact">
            <li>
              <MapPin size={16} />
              <span>{company.address.join(' ')}</span>
            </li>
            <li>
              <Phone size={16} />
              <span>{company.phones.join(' / ')}</span>
            </li>
            <li>
              <Mail size={16} />
              <a href={`mailto:${company.emails[0]}`}>{company.emails[0]}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Spectrum Infrastructure. All rights reserved.</span>
        <span>Nashik, Maharashtra</span>
      </div>
    </footer>
  );
}
