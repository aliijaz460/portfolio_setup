import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks } from '../data/portfolio.js';
import { useContent } from '../ContentContext.jsx';
import { ThemeToggle } from '../theme.jsx';
import { initials, useScroll } from '../hooks.js';

const ids = navLinks.map((l) => l.href.slice(1));

export default function Navbar() {
  const { profile } = useContent();
  const { progress, active } = useScroll(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onPointer = (e) => !e.target.closest('.nav') && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <>
      <div className="progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className="nav">
        <a href="#home" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__logo">{initials(profile.name)}</span>
          <span className="nav__name">
            <strong>{profile.name}</strong>
            <small><i aria-hidden="true" /> {profile.role}</small>
          </span>
        </a>

        <nav id="nav-menu" className={`nav__menu ${open ? 'is-open' : ''}`} aria-label="Main">
          <ul>
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={isActive ? 'is-active' : ''}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav__actions">
          <span className="nav__divider" aria-hidden="true" />
          <ThemeToggle />
          <a href="#contact" className="nav__cta" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
    </>
  );
}
