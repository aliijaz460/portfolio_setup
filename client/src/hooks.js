import { useEffect, useState } from 'react';

// Scroll progress (0..1) and the section currently being read.
export function useScroll(ids) {
  const [state, setState] = useState({ progress: 0, active: ids[0] });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      let active = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) active = id;
      }
      // The last section may be too short to reach the line above
      if (max > 0 && window.scrollY >= max - 4) active = ids[ids.length - 1];
      setState((s) => (s.progress === progress && s.active === active ? s : { progress, active }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  return state;
}

// Copy text and report which key was copied for a short moment
export function useCopy() {
  const [copied, setCopied] = useState('');
  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(''), 1800);
    } catch {
      /* clipboard blocked: the text is still visible to select */
    }
  };
  return [copied, copy];
}

export const isSet = (v) => !!v && !String(v).startsWith('[');

export const initials = (name = '') =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
