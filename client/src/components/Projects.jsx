import { Check, ExternalLink, Github, ImageIcon, Lock } from 'lucide-react';
import { useContent } from '../ContentContext.jsx';
import { fileUrl } from '../api.js';
import { Reveal, SectionHead } from './ui.jsx';

export default function Projects() {
  const { projects } = useContent();
  return (
    <section id="projects" className="section container">
      <SectionHead badge="Portfolio" title="Featured" accent="Projects" text="A selection of things I have built and worked on." />

      <div className="projects">
        {projects.map((p, i) => (
          <Reveal as="article" key={p.title + i} className="card card--hover project">
            <div className="project__bar">
              <span className="project__dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="project__url">
                <Lock size={11} aria-hidden="true" />
                <span>{p.demo ? p.demo.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'live link coming soon'}</span>
              </span>
              <span className={`project__status ${p.demo ? 'is-live' : ''}`}>{p.demo ? 'Live' : 'Project'}</span>
            </div>

            <div className="project__grid">
              <div className="project__media">
                {p.image ? (
                  <img src={fileUrl(p.image)} alt={`${p.title} screenshot`} loading="lazy" />
                ) : (
                  <div className="project__placeholder">
                    <ImageIcon size={34} aria-hidden="true" />
                    <span>Screenshot coming soon</span>
                  </div>
                )}
              </div>

              <div className="project__body">
                {p.type && <span className="pill pill--cyan">{p.type}</span>}
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                {p.highlights?.length > 0 && (
                  <div className="project__highlights">
                    <p className="eyebrow">Highlights</p>
                    <ul>
                      {p.highlights.map((h) => (
                        <li key={h}><Check size={14} aria-hidden="true" /> {h}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {p.role && <p className="project__role"><strong>My role:</strong> {p.role}</p>}
                {p.stack?.length > 0 && (
                  <ul className="tags" aria-label="Tech stack">
                    {p.stack.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
                <div className="project__links">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn--primary btn--sm">
                      Live demo <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
                      <Github size={14} aria-hidden="true" /> Code
                    </a>
                  )}
                  <a href="#contact" className="btn btn--ghost btn--sm">Ask about it</a>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
