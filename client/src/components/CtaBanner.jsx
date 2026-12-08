import { ArrowRight, Download } from 'lucide-react';
import { useContent } from '../ContentContext.jsx';
import { fileUrl } from '../api.js';
import { Reveal } from './ui.jsx';

export default function CtaBanner() {
  const { profile } = useContent();
  return (
    <Reveal className="container">
      <div className="cta-banner">
        <h2>
          Ready to build something <span className="gradient-text">great</span>?
        </h2>
        <p>
          I'm actively looking for opportunities where I can contribute, grow,
          and build impactful products with a great team.
        </p>
        <div className="hero__actions">
          <a href="#contact" className="btn btn--primary">
            Let's connect <ArrowRight size={16} aria-hidden="true" />
          </a>
          {profile.cvUrl && (
            <a href={fileUrl(profile.cvUrl)} className="btn btn--ghost" target="_blank" rel="noreferrer">
              <Download size={15} aria-hidden="true" /> Download CV
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}
