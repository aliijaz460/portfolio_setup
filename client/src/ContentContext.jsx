import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api.js';
import { defaultContent, withDefaults } from './data/portfolio.js';

const ContentContext = createContext(defaultContent);

export function ContentProvider({ children }) {
  const [content, setContent] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    api
      .getContent(ctrl.signal)
      .then((data) => setContent(withDefaults(data)))
      .catch(() => setContent(defaultContent));
    return () => ctrl.abort();
  }, []);

  if (!content) {
    return (
      <div className="loader" role="status">
        <span className="loader__dot" />
        <span className="sr-only">Loading…</span>
      </div>
    );
  }
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext);
