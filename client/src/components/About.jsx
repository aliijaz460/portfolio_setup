import { Check, Download, GraduationCap, Mail, Phone, Sparkles, User } from 'lucide-react';
import { useContent } from '../ContentContext.jsx';
import { fileUrl } from '../api.js';
import { isSet, useCopy } from '../hooks.js';
import { Reveal, SectionHead } from './ui.jsx';

export default function About() {
  const { about, profile, contact, education, focusAreas } = useContent();
  const [copied, copy] = useCopy();

  const whatsapp = isSet(contact.phone) ? `https://wa.me/${String(contact.phone).replace(/\D/g, '')}` : null;
  const rows = [
    isSet(contact.email) && { key: 'email', label: 'Primary Email', value: contact.email, Icon: Mail, tone: 'cyan' },
    isSet(contact.phone) && { key: 'phone', label: 'Phone / WhatsApp', value: contact.phone, Icon: Phone, tone: 'green' },
  ].filter(Boolean);

  return (
    <section id="about" className="section container">
      <SectionHead badge="About me" title="Behind the" accent="Code" text={about.heading} />

      <div className="bento">
        <Reveal className="card bento__main">
          <div className="who">
            <span className="icon-box icon-box--cyan"><User size={22} aria-hidden="true" /></span>
            <div>
              <h3 className="gradient-text">{profile.name}</h3>
              <small>{profile.role}</small>
            </div>
          </div>
          <p className="bento__bio">{about.text}</p>
          {focusAreas.length > 0 && (
            <ul className="focus">
              {focusAreas.map((f, i) => (
                <li key={f.title + i}>
                  <strong><Sparkles size={14} aria-hidden="true" /> {f.title}</strong>
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal className="card bento__edu" delay={100}>
          <span className="icon-box icon-box--purple"><GraduationCap size={22} aria-hidden="true" /></span>
          <p className="eyebrow eyebrow--purple">Education</p>
          <h3>{education.degree}</h3>
          <p className="bento__school">{education.school}</p>
          <p className="muted">{education.dates}</p>
        </Reveal>

        <Reveal className="card bento__connect">
          <div className="card__row">
            <p className="eyebrow">Direct connect</p>
            {profile.location && (
              <span className="online">{profile.location}{profile.timezone ? ` (${profile.timezone})` : ''}</span>
            )}
          </div>
          {rows.map(({ key, label, value, Icon, tone }) => (
            <div key={key} className="line">
              <span className={`icon-box icon-box--sm icon-box--${tone}`}><Icon size={17} aria-hidden="true" /></span>
              <div>
                <small>{label}</small>
                <strong className="line__value">{value}</strong>
              </div>
              {key === 'phone' ? (
                <a href={whatsapp} className="chip-btn chip-btn--whatsapp" target="_blank" rel="noreferrer">WhatsApp</a>
              ) : (
                <button type="button" className="chip-btn" onClick={() => copy(key, value)} aria-live="polite">
                  {copied === key && <Check size={13} aria-hidden="true" />}
                  {copied === key ? 'Copied' : 'Copy'}
                </button>
              )}
            </div>
          ))}
          <div className="bento__buttons">
            {profile.cvUrl && (
              <a href={fileUrl(profile.cvUrl)} className="btn btn--primary bento__cv" target="_blank" rel="noreferrer" download>
                <Download size={16} aria-hidden="true" /> Download CV
              </a>
            )}
            <a href="#contact" className={`btn ${profile.cvUrl ? 'btn--ghost' : 'btn--primary'}`}>Contact Me</a>
          </div>
        </Reveal>

        {about.quote && (
          <Reveal className="card bento__quote" delay={100}>
            <p className="eyebrow eyebrow--blue">How I work</p>
            <h3>{about.quoteTitle}</h3>
            <blockquote>“{about.quote}”</blockquote>
          </Reveal>
        )}
      </div>
    </section>
  );
}
