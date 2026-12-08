import { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { useContent } from '../ContentContext.jsx';
import { api } from '../api.js';
import { isSet } from '../hooks.js';
import { Reveal, SectionHead } from './ui.jsx';

const empty = { name: '', email: '', subject: '', message: '', website: '' };

const steps = [
  { title: 'Send a message', text: 'Tell me about the role or project.' },
  { title: 'I read it personally', text: 'It lands straight in my inbox.' },
  { title: 'Let’s talk', text: 'I reply by email to set up a quick call.' },
];

export default function Contact() {
  const { contact, profile } = useContent();
  const links = [
    isSet(contact.email) && { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, Icon: Mail, tone: 'cyan' },
    isSet(contact.phone) && { label: 'Phone', value: contact.phone, href: `tel:${contact.phone}`, Icon: Phone, tone: 'green' },
    isSet(contact.github) && { label: 'GitHub', value: contact.github.replace(/^https?:\/\/(www\.)?/, ''), href: contact.github, Icon: Github, tone: 'blue' },
    isSet(contact.linkedin) && { label: 'LinkedIn', value: contact.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: contact.linkedin, Icon: Linkedin, tone: 'purple' },
  ].filter(Boolean);

  return (
    <section id="contact" className="section container">
      <SectionHead badge="Contact" title="Get In" accent="Touch" text="Have a project idea or a role in mind? Send me a message and I’ll get back to you." />
      <div className="contact">
        <Reveal className="card contact__intro">
          <h3>Have a project idea?<br /><span className="gradient-text">Let’s work together.</span></h3>
          <p>
            Hiring for a role or need a developer for a responsive interface, an API, or a full-stack
            feature? Fill in the form and your message comes straight to my inbox.
          </p>
          {profile.location && <p className="online">{profile.location}</p>}
          <ol className="contact__steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="contact__stepNum" aria-hidden="true">{i + 1}</span>
                <span>
                  <strong>{s.title}</strong>
                  <small>{s.text}</small>
                </span>
              </li>
            ))}
          </ol>
          {links.length > 0 && (
            <ul className="contact__links">
              {links.map(({ label, value, href, Icon, tone }) => (
                <li key={label}>
                  <a className="contact__item" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                    <span className={`icon-box icon-box--sm icon-box--${tone}`}><Icon size={18} aria-hidden="true" /></span>
                    <span>
                      <small>{label}</small>
                      <strong>{value}</strong>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal className="card contact__formCard" delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

function ContactForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      await api.sendMessage(form);
      setForm(empty);
      setStatus('sent');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="cform__done" role="status">
        <span className="icon-box icon-box--green"><CheckCircle2 size={24} aria-hidden="true" /></span>
        <h3>Message sent!</h3>
        <p>Thanks for reaching out. I’ll reply to your email as soon as I can.</p>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStatus('idle')}>Send another message</button>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form className="cform" onSubmit={submit}>
      <div className="cform__row">
        <label className="cform__field">
          <span>Your name</span>
          <input type="text" name="name" autoComplete="name" required maxLength={100} value={form.name} onChange={set('name')} placeholder="Jane Smith" />
        </label>
        <label className="cform__field">
          <span>Your email</span>
          <input type="email" name="email" autoComplete="email" required maxLength={200} value={form.email} onChange={set('email')} placeholder="jane@company.com" />
        </label>
      </div>
      <label className="cform__field">
        <span>Subject <em>(optional)</em></span>
        <input type="text" name="subject" maxLength={150} value={form.subject} onChange={set('subject')} placeholder="Job opportunity, freelance project…" />
      </label>
      <label className="cform__field">
        <span>Message</span>
        <textarea name="message" rows={6} required minLength={10} maxLength={5000} value={form.message} onChange={set('message')} placeholder="Tell me about the role or project, timeline and budget…" />
      </label>
      {/* Hidden from people; bots that fill it are ignored */}
      <label className="cform__trap" aria-hidden="true">
        Website <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
      </label>
      {status === 'error' && <p className="cform__error" role="alert">{error}</p>}
      <button type="submit" className="btn btn--primary cform__submit" disabled={sending}>
        {sending ? 'Sending…' : <>Send message <Send size={16} aria-hidden="true" /></>}
      </button>
    </form>
  );
}
