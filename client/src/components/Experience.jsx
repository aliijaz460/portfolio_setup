import { useState } from 'react';
import { Briefcase, Check, Code2 } from 'lucide-react';
import { useContent } from '../ContentContext.jsx';
import { Reveal, SectionHead } from './ui.jsx';

export default function Experience() {
  const { experience } = useContent();
  const [filter, setFilter] = useState('All');
  const companies = [...new Set(experience.map((j) => j.company).filter(Boolean))];
  const list = filter === 'All' ? experience : experience.filter((j) => j.company === filter);

  return (
    <section id="experience" className="section container">
      <SectionHead badge="My journey" title="Work" accent="Experience" text="Where I have worked and what I did there." />

      {companies.length > 1 && (
        <div className="tabs" role="group" aria-label="Filter experience">
          {['All', ...companies].map((c) => (
            <button key={c} type="button" className={filter === c ? 'is-active' : ''} aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
      )}

      <ol className="timeline">
        {list.map((job, i) => {
          const tone = i % 2 ? 'purple' : 'cyan';
          const Icon = i % 2 ? Code2 : Briefcase;
          return (
            <Reveal as="li" key={job.role + job.company + filter} className={`job job--${tone}`}>
              <span className="job__dot" aria-hidden="true" />
              <article className="card card--hover">
                <div className="job__top">
                  <span className={`icon-box icon-box--${tone}`}><Icon size={22} aria-hidden="true" /></span>
                  <div className="job__title">
                    {job.current && <span className="pill pill--green pill--dot">Current role</span>}
                    <h3 className="gradient-text">{job.role}</h3>
                    <p>{job.company}</p>
                  </div>
                  {job.dates && <span className="job__date">{job.dates}</span>}
                </div>
                {job.points?.length > 0 && (
                  <ul className="job__points">
                    {job.points.map((p) => (
                      <li key={p}><Check size={15} aria-hidden="true" /> {p}</li>
                    ))}
                  </ul>
                )}
                {job.tech?.length > 0 && (
                  <ul className="tags" aria-label="Technologies">
                    {job.tech.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
                {job.note && <p className="job__note">{job.note}</p>}
              </article>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
