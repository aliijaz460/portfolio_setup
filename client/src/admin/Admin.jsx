import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, Eye, EyeOff, LogOut, RotateCcw, Save } from 'lucide-react';
import { api } from '../api.js';
import { supabase } from '../supabase.js';
import { defaultContent, withDefaults } from '../data/portfolio.js';
import { ThemeToggle } from '../theme.jsx';
import { sections } from './schema.js';
import { SectionEditor, UploadContext } from './Fields.jsx';
import './admin.css';

export default function Admin() {
  const [session, setSession] = useState(undefined); // undefined = loading

  useEffect(() => {
    document.title = 'Admin — Portfolio';
    if (!supabase) { setSession(null); return; }

    supabase.auth.getSession().then(({ data: { session: s } }) => setSession(s));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  const logout = useCallback(async () => {
    await api.logout();
    setSession(null);
  }, []);

  if (session === undefined) {
    return <div className="loader" role="status"><span className="loader__dot" /><span className="sr-only">Loading…</span></div>;
  }

  if (!session) {
    return <Login onLogin={setSession} />;
  }
  return <Dashboard session={session} onLogout={logout} />;
}

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const session = await api.login(email, password);
      onLogin(session);
    } catch (err) {
      setError(err.message || 'Login failed. Check your credentials.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="alogin">
      <form className="alogin__card" onSubmit={submit}>
        <h1>Admin login</h1>
        <p>Sign in to edit your portfolio.</p>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" autoFocus autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="pw">Password</label>
        <div className="alogin__pw">
          <input id="pw" type={showPw ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="button" className="alogin__eye" onClick={() => setShowPw((s) => !s)} aria-label={showPw ? 'Hide password' : 'Show password'}>
            {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {error && <p className="aerror" role="alert">{error}</p>}
        <button className="btn btn--primary" disabled={busy || !email || !password}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <a href="/" className="alogin__back">← Back to portfolio</a>
      </form>
    </div>
  );
}

function Dashboard({ session, onLogout }) {
  const [draft, setDraft] = useState(null);
  const [savedJson, setSavedJson] = useState('');
  const [active, setActive] = useState(sections[0].key);
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editorRev, setEditorRev] = useState(0);

  useEffect(() => {
    api
      .getContent()
      .then((data) => {
        const c = withDefaults(data);
        setDraft(c);
        setSavedJson(JSON.stringify(c));
        if (!data) setStatus({ type: 'info', text: 'Nothing saved yet — showing the default content. Edit and press Save to publish it.' });
      })
      .catch(() => {
        setDraft(defaultContent);
        setSavedJson(JSON.stringify(defaultContent));
        setStatus({ type: 'error', text: 'Could not load content. Showing defaults.' });
      });
  }, [session]);

  const dirty = draft !== null && JSON.stringify(draft) !== savedJson;

  useEffect(() => {
    if (!dirty) return;
    const handler = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);

  const upload = useCallback(
    async (file) => {
      try {
        return await api.upload(file);
      } catch (err) {
        if (err.message?.includes('JWT')) onLogout();
        throw err;
      }
    },
    [onLogout]
  );

  async function save() {
    setSaving(true);
    setStatus(null);
    try {
      await api.saveContent(draft);
      setSavedJson(JSON.stringify(draft));
      setStatus({ type: 'ok', text: 'Saved! Your portfolio is updated.' });
    } catch (err) {
      if (err.message?.includes('JWT')) return onLogout();
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  }

  function resetDefaults() {
    if (!window.confirm('Replace everything with the default content? (Nothing is saved until you press Save.)')) return;
    setDraft(structuredClone(defaultContent));
    setEditorRev((r) => r + 1);
  }

  if (!draft) return <div className="loader"><span className="loader__dot" /></div>;

  const section = sections.find((s) => s.key === active);

  return (
    <UploadContext.Provider value={upload}>
      <div className="admin">
        <header className="admin__bar">
          <strong className="admin__logo">Portfolio Admin</strong>
          <div className="admin__barActions">
            {dirty && <span className="admin__dirty">Unsaved changes</span>}
            <ThemeToggle />
            <a href="/" target="_blank" rel="noreferrer" className="abtn abtn--ghost">
              <ExternalLink size={14} aria-hidden="true" /> View site
            </a>
            <button type="button" className="abtn abtn--ghost" onClick={onLogout}>
              <LogOut size={14} aria-hidden="true" /> Logout
            </button>
            <button type="button" className="btn btn--primary btn--sm" onClick={save} disabled={saving || !dirty}>
              <Save size={14} aria-hidden="true" /> {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        </header>

        <div className="admin__layout">
          <nav className="admin__tabs" aria-label="Sections">
            {sections.map((s) => (
              <button
                key={s.key}
                type="button"
                className={s.key === active ? 'is-active' : ''}
                aria-current={s.key === active ? 'page' : undefined}
                onClick={() => setActive(s.key)}
              >
                {s.label}
              </button>
            ))}
            <button type="button" className="admin__reset" onClick={resetDefaults}>
              <RotateCcw size={14} aria-hidden="true" /> Reset to defaults
            </button>
          </nav>

          <main className="admin__main">
            {status && (
              <p className={`astatus astatus--${status.type}`} role="status">
                {status.text}
              </p>
            )}
            <h1>{section.label}</h1>
            <SectionEditor
              key={`${active}-${editorRev}`}
              section={section}
              value={draft[section.key]}
              onChange={(v) => setDraft((d) => ({ ...d, [section.key]: v }))}
            />
          </main>
        </div>
      </div>
    </UploadContext.Provider>
  );
}
