import { useEffect, useRef, useState } from 'react';

// Fades content in the first time it scrolls into view
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`fade ${shown ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

export function SectionHead({ badge, title, accent, text }) {
  return (
    <Reveal as="header" className="head">
      <span className="pill pill--cyan">{badge}</span>
      <h2>
        {title} <span className="gradient-text">{accent}</span>
      </h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}
