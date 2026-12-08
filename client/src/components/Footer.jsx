import { navLinks } from '../data/portfolio.js';
import { useContent } from '../ContentContext.jsx';

export default function Footer() {
  const { profile } = useContent();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <strong className="gradient-text">{profile.name}</strong>
          <p>{profile.role} · {profile.location}</p>
        </div>
        <nav aria-label="Footer">
          {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <p className="footer__copy">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
