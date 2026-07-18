import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/#home', label: 'Home', hash: 'home' },
  { to: '/#about', label: 'About', hash: 'about' },
  { to: '/#skills', label: 'Skills', hash: 'skills' },
  { to: '/#experience', label: 'Experience', hash: 'experience' },
  { to: '/#projects', label: 'Projects', hash: 'projects' },
  { to: '/#contact', label: 'Contact', hash: 'contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { isAdmin } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location]);

  const isActive = (hash) => location.pathname === '/' && location.hash === `#${hash}`;

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <Link to="/#home" className="nav__brand" onClick={() => setOpen(false)}>
          KK<span>.</span>
        </Link>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <Link
              key={l.hash}
              to={l.to}
              className={isActive(l.hash) || (l.hash === 'home' && location.pathname === '/' && !location.hash) ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          {isAdmin && (
            <NavLink to="/admin" onClick={() => setOpen(false)}>
              Admin
            </NavLink>
          )}
        </nav>

        <div className="nav__actions">
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link to="/#contact" className="btn btn--primary nav__cta" onClick={() => setOpen(false)}>
            Let&apos;s Talk
          </Link>
          <button
            type="button"
            className="icon-btn nav__menu"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
