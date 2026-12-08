import { Github, Linkedin, Mail } from 'lucide-react';
import { useContent } from '../ContentContext.jsx';
import { isSet } from '../hooks.js';

export default function SocialDock() {
  const { contact } = useContent();
  const links = [
    { label: 'LinkedIn', Icon: Linkedin, href: isSet(contact.linkedin) && contact.linkedin },
    { label: 'GitHub', Icon: Github, href: isSet(contact.github) && contact.github },
    { label: 'Email', Icon: Mail, href: isSet(contact.email) && `mailto:${contact.email}` },
  ];
  return (
    <aside className="dock" aria-label="Social links">
      <ul>
        {links.map(({ label, Icon, href }) => (
          <li key={label}>
            <a
              href={href || '#contact'}
              className={href ? '' : 'is-empty'}
              target={href && href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={href ? label : `${label} (not added yet)`}
              title={href ? label : `${label} — add it in the admin panel`}
            >
              <Icon size={19} />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
