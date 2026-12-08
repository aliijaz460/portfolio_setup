import { ArrowRight } from 'lucide-react';
import { useContent } from '../ContentContext.jsx';
import { fileUrl } from '../api.js';
import { serviceIcons } from '../icons.js';
import { Reveal, SectionHead } from './ui.jsx';

const tones = ['cyan', 'blue', 'purple'];

export default function Services() {
  const { services } = useContent();
  return (
    <section id="services" className="section container">
      <SectionHead badge="Services" title="What I" accent="Build" text="From the interface your users see to the API and database behind it." />
      <div className="services">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.icon] || serviceIcons.monitor;
          return (
            <Reveal as="article" key={s.title + i} className="card card--hover service" delay={(i % 3) * 90}>
              {s.image ? (
                <img className="service__img" src={fileUrl(s.image)} alt="" loading="lazy" />
              ) : (
                <span className={`icon-box icon-box--${tones[i % 3]}`} aria-hidden="true"><Icon size={24} /></span>
              )}
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <a href="#contact" className="link">
                Let’s work together <ArrowRight size={14} aria-hidden="true" />
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
