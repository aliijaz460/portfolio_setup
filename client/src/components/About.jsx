import { Check, Copy, Download, GraduationCap, Mail, Phone, Sparkles, User } from 'lucide-react';
import { useContent } from '../ContentContext.jsx';
import { fileUrl } from '../api.js';
import { isSet, useCopy } from '../hooks.js';
import { Reveal, SectionHead } from './ui.jsx';

export default function About() {
  const { about, profile, contact, education, focusAreas } = useContent();
  const [copied, copy] = useCopy();

  const rows = [
    { key: 'email', label: 'Email', value: contact.email, Icon: Mail },
    { key: 'phone', label: 'Phone', value: contact.phone, Icon: Phone },
  ];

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
            {profile.location && <span className="online">{profile.location}</span>}
          </div>
          {rows.map(({ key, label, value, Icon }) => (
            <div key={key} className="line">
              <span className="icon-box icon-box--sm icon-box--cyan"><Icon size={17} aria-hidden="true" /></span>
              <div>
                <small>{label}</small>
                <strong>{value}</strong>
              </div>
              {isSet(value) && (
                <button type="button" className="chip-btn" onClick={() => copy(key, value)}>
                  {copied === key ? <Check size={13} /> : <Copy size={13} />}
                  {copied === key ? 'Copied' : 'Copy'}
                </button>
              )}
            </div>
          ))}
          <div className="bento__buttons">
            {profile.cvUrl && (
              <a href={fileUrl(profile.cvUrl)} className="btn btn--primary" target="_blank" rel="noreferrer">
                <Download size={15} aria-hidden="true" /> Download CV
              </a>
            )}
            <a href="#contact" className={`btn ${profile.cvUrl ? 'btn--ghost' : 'btn--primary'}`}>Contact me</a>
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
