import { Code2, Target, Users, Zap } from 'lucide-react';
import { useContent } from '../ContentContext.jsx';
import { Reveal, SectionHead } from './ui.jsx';

const icons = { zap: Zap, code: Code2, users: Users, target: Target };
const tones = ['cyan', 'blue', 'purple', 'green'];

export default function WhyMe() {
  const { whyMe } = useContent();
  if (!whyMe?.length) return null;
  return (
    <section className="section container">
      <SectionHead badge="Why hire me" title="What I" accent="Bring" text="Core strengths I bring to every team and project." />
      <div className="why-grid">
        {whyMe.map((item, i) => {
          const Icon = icons[item.icon] || Zap;
          return (
            <Reveal key={item.title} className="card card--hover why-card" delay={i * 80}>
              <span className={`icon-box icon-box--${tones[i % tones.length]}`}>
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
