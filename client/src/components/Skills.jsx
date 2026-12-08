import { useState } from 'react';
import { useContent } from '../ContentContext.jsx';
import { SectionHead } from './ui.jsx';

const tones = ['cyan', 'blue', 'purple', 'green'];

// Short monogram for a skill card, e.g. "React.js" -> "Re", "Redux Toolkit" -> "RT"
function monogram(name) {
  const words = name.replace(/\.js\b/gi, '').split(/[^A-Za-z0-9+#]+/).filter(Boolean);
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();
  return (words[0] || name).slice(0, 2);
}

export default function Skills() {
  const { skillGroups } = useContent();
  const [filter, setFilter] = useState(-1);

  const skills = skillGroups.flatMap((g, gi) =>
    filter === -1 || filter === gi ? (g.items || []).map((name) => ({ name, group: g.title, tone: tones[gi % tones.length] })) : []
  );

  return (
    <section id="skills" className="section container">
      <SectionHead badge="Tech stack" title="My" accent="Skills" text="Technologies I have worked with across the stack." />

      <div className="tabs" role="group" aria-label="Filter skills">
        {['All', ...skillGroups.map((g) => g.title)].map((label, i) => (
          <button key={label + i} type="button" className={filter === i - 1 ? 'is-active' : ''} aria-pressed={filter === i - 1} onClick={() => setFilter(i - 1)}>
            {label}
          </button>
        ))}
      </div>

      <ul className="skills">
        {skills.map((s, i) => (
          <li key={`${filter}-${s.group}-${s.name}`} className={`skill skill--${s.tone}`} style={{ animationDelay: `${Math.min(i, 20) * 25}ms` }}>
            <span className={`icon-box icon-box--sm icon-box--${s.tone}`} aria-hidden="true">{monogram(s.name)}</span>
            <strong>{s.name}</strong>
            <small>{s.group}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
