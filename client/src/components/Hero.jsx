import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Download, MapPin } from 'lucide-react';
import { useContent } from '../ContentContext.jsx';
import { fileUrl } from '../api.js';
import { isSet, useCopy } from '../hooks.js';

function Typewriter({ words }) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (!words?.length) return;
    let cancelled = false;
    let timer;
    let idx = 0, pos = 0, deleting = false;

    function tick() {
      if (cancelled) return;
      const word = words[idx];
      if (!deleting) {
        pos++;
        setText(word.slice(0, pos));
        if (pos >= word.length) {
          timer = setTimeout(() => { deleting = true; tick(); }, 2000);
          return;
        }
        timer = setTimeout(tick, 80);
      } else {
        pos--;
        setText(word.slice(0, pos));
        if (pos <= 0) {
          deleting = false;
          idx = (idx + 1) % words.length;
        }
        timer = setTimeout(tick, 40);
      }
    }

    timer = setTimeout(tick, 500);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [words]);

  return <>{text}<span className="typewriter-cursor" aria-hidden="true" /></>;
}

function Counter({ value }) {
  const ref = useRef(null);
  const num = parseInt(value);
  const suffix = isNaN(num) ? '' : String(value).replace(/^\d+/, '');
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isNaN(num) || !ref.current) return;
    let cancelled = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      (function step(now) {
        if (cancelled) return;
        const p = Math.min((now - start) / 1200, 1);
        setCount(Math.round((1 - Math.pow(1 - p, 3)) * num));
        if (p < 1) requestAnimationFrame(step);
      })(performance.now());
    }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => { cancelled = true; io.disconnect(); };
  }, [num]);

  if (isNaN(num)) return <>{value}</>;
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Hero() {
  const { profile, contact, stats, techTiles, typewriterRoles } = useContent();
  const roles = typewriterRoles?.length ? typewriterRoles : [profile.role];
  const [copied, copy] = useCopy();
  const badges = (profile.badges || []).slice(0, 2);

  return (
    <>
      <section id="home" className="hero container">
        <div className="hero__text reveal">
          {profile.badge && (
            <span className="pill pill--cyan pill--dot">{profile.badge}</span>
          )}
          <h1>
            Hi, I’m <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="hero__role gradient-text">
            {roles.length > 1 ? <Typewriter words={roles} /> : profile.role}
          </p>
          {profile.headline && <p className="hero__headline">{profile.headline}</p>}
          <p className="hero__intro">{profile.intro}</p>
          {profile.location && (
            <p className="hero__location">
              <MapPin size={15} aria-hidden="true" /> {profile.location}
            </p>
          )}

          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary">
              Hire Me <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#projects" className="btn btn--ghost">Explore Projects</a>
            {isSet(contact.email) && (
              <button type="button" className="btn btn--ghost btn--icon" onClick={() => copy('email', contact.email)} aria-live="polite">
                {copied === 'email' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copied === 'email' ? 'Copied!' : 'Copy Email'}
              </button>
            )}
            {profile.cvUrl && (
              <a href={fileUrl(profile.cvUrl)} className="btn btn--ghost btn--icon" target="_blank" rel="noreferrer" download>
                <Download size={15} aria-hidden="true" /> CV
              </a>
            )}
          </div>

          {stats.length > 0 && (
            <ul className="stats">
              {stats.map((s, i) => (
                <li key={s.value + i}>
                  <strong className="gradient-text"><Counter value={s.value} /></strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hero__visual reveal">
          <div className="portrait">
            <div className="portrait__ring">
              <img src={fileUrl(profile.photo) || '/profile-placeholder.svg'} alt={`Portrait of ${profile.name}`} />
            </div>
            {badges.map((b, i) => (
              <span key={b} className={`float float--${i}`}>
                <i aria-hidden="true" /> {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {techTiles.length > 0 && (
        <div className="marquee">
          <div className="marquee__track">
            {/* Content is repeated so the loop has no gap; copies are hidden from screen readers */}
            {[0, 1].map((copyIndex) => (
              <ul key={copyIndex} aria-hidden={copyIndex === 1 || undefined}>
                {[...techTiles, ...(techTiles.length < 6 ? techTiles : [])].map((t, i) => (
                  <li key={t + i}>{t}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
