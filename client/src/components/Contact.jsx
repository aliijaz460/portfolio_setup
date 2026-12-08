import { ArrowRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useContent } from '../ContentContext.jsx';
import { isSet } from '../hooks.js';
import { Reveal, SectionHead } from './ui.jsx';

export default function Contact() {
  const { contact, profile } = useContent();
  const email = isSet(contact.email) ? `mailto:${contact.email}` : null;
  const items = [
    { label: 'Email me', value: contact.email, href: email, Icon: Mail, tone: 'cyan' },
    { label: 'Call me', value: contact.phone, href: isSet(contact.phone) ? `tel:${contact.phone}` : null, Icon: Phone, tone: 'green' },
    { label: 'GitHub', value: contact.github || '[Add GitHub URL]', href: contact.github || null, Icon: Github, tone: 'blue' },
    { label: 'LinkedIn', value: contact.linkedin || '[Add LinkedIn URL]', href: contact.linkedin || null, Icon: Linkedin, tone: 'purple' },
  ];

  return (
    <section id="contact" className="section container">
      <SectionHead badge="Contact" title="Get In" accent="Touch" text="Have a project idea or a role in mind? I’d be happy to talk about it." />
      <div className="contact">
        <Reveal className="card contact__intro">
          <h3>Have a project idea?<br /><span className="gradient-text">Let’s work together.</span></h3>
          <p>
            Looking for a developer to build a responsive interface, an API, or a full-stack
            feature? Reach out and tell me what you need.
          </p>
          {profile.location && <p className="online">{profile.location}</p>}
          {email && (
            <a href={email} className="btn btn--primary">
              Send an email <ArrowRight size={16} aria-hidden="true" />
            </a>
          )}
        </Reveal>

        <Reveal as="ul" className="contact__list" delay={100}>
          {items.map(({ label, value, href, Icon, tone }) => {
            const inner = (
              <>
                <span className={`icon-box icon-box--sm icon-box--${tone}`}><Icon size={18} aria-hidden="true" /></span>
                <span>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </span>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <a className="card card--hover contact__item" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div className="card contact__item contact__item--empty">{inner}</div>
                )}
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
