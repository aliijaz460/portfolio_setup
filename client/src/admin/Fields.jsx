import { createContext, useContext, useId, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, FileText, ImageIcon, Plus, Trash2, Upload } from 'lucide-react';
import { fileUrl } from '../api.js';

// Gives upload fields access to the logged-in upload function
export const UploadContext = createContext(null);

// ---------- Single field ----------
export function Field({ field, value, onChange }) {
  const id = useId();

  if (field.type === 'checkbox') {
    return (
      <label className="afield afield--check">
        <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
        <span>{field.label}</span>
      </label>
    );
  }

  let input;
  switch (field.type) {
    case 'textarea':
      input = <textarea id={id} rows={field.rows || 4} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
      break;
    case 'select':
      input = (
        <select id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      );
      break;
    case 'lines':
      input = <ListText id={id} value={value} onChange={onChange} sep={'\n'} rows={field.rows} />;
      break;
    case 'tags':
      input = <ListText id={id} value={value} onChange={onChange} sep="," />;
      break;
    case 'image':
    case 'file':
      input = <UploadField id={id} value={value} onChange={onChange} isImage={field.type === 'image'} accept={field.accept} />;
      break;
    default:
      input = (
        <input
          id={id}
          type={field.type === 'url' ? 'url' : 'text'}
          placeholder={field.type === 'url' ? 'https://…' : undefined}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }

  return (
    <div className="afield">
      <label htmlFor={id}>{field.label}</label>
      {input}
      {field.hint && <small>{field.hint}</small>}
    </div>
  );
}

// Edits an array of strings as text (one per line, or comma-separated).
// Keeps its own text so typing a trailing comma/newline isn't swallowed.
function ListText({ id, value, onChange, sep, rows }) {
  const [text, setText] = useState(() => (value || []).join(sep === '\n' ? '\n' : ', '));
  const handle = (t) => {
    setText(t);
    onChange(t.split(sep).map((s) => s.trim()).filter(Boolean));
  };
  return sep === '\n' ? (
    <textarea id={id} rows={rows || 4} value={text} onChange={(e) => handle(e.target.value)} />
  ) : (
    <input id={id} type="text" value={text} onChange={(e) => handle(e.target.value)} />
  );
}

function UploadField({ id, value, onChange, isImage, accept }) {
  const upload = useContext(UploadContext);
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      onChange(await upload(file));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="upload">
      <div className="upload__preview">
        {value && isImage ? (
          <img src={fileUrl(value)} alt="" />
        ) : value ? (
          <FileText size={26} aria-hidden="true" />
        ) : (
          <ImageIcon size={26} aria-hidden="true" />
        )}
      </div>
      <div className="upload__controls">
        <input id={id} type="text" placeholder="Upload a file or paste a URL" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
        <div className="upload__buttons">
          <button type="button" className="abtn" onClick={() => inputRef.current?.click()} disabled={busy}>
            <Upload size={14} aria-hidden="true" /> {busy ? 'Uploading…' : 'Upload'}
          </button>
          {value && (
            <button type="button" className="abtn abtn--ghost" onClick={() => onChange('')}>
              Remove
            </button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          hidden
          accept={accept || 'image/png,image/jpeg,image/webp,image/gif'}
          onChange={handleFile}
        />
        {error && <p className="aerror" role="alert">{error}</p>}
      </div>
    </div>
  );
}

// ---------- Whole section ----------
export function SectionEditor({ section, value, onChange }) {
  if (section.kind === 'value') {
    return <Field field={section.field} value={value} onChange={onChange} />;
  }
  if (section.kind === 'object') {
    return (
      <div className="afields">
        {section.fields.map((f) => (
          <Field key={f.name} field={f} value={value?.[f.name]} onChange={(v) => onChange({ ...value, [f.name]: v })} />
        ))}
      </div>
    );
  }
  return <ListEditor section={section} items={value || []} onChange={onChange} />;
}

function ListEditor({ section, items, onChange }) {
  const [openIndex, setOpenIndex] = useState(null);
  // Bumped on reorder/delete so field components remount with the right item
  const [rev, setRev] = useState(0);

  const update = (i, item) => onChange(items.map((x, j) => (j === i ? item : x)));
  const remove = (i) => {
    const name = items[i][section.titleField] || 'this item';
    if (!window.confirm(`Delete “${name}”?`)) return;
    onChange(items.filter((_, j) => j !== i));
    setOpenIndex(null);
    setRev((r) => r + 1);
  };
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
    setOpenIndex(openIndex === i ? j : openIndex === j ? i : openIndex);
    setRev((r) => r + 1);
  };
  const add = () => {
    onChange([...items, structuredClone(section.empty)]);
    setOpenIndex(items.length);
  };

  return (
    <div className="alist">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={`${rev}-${i}`} className={`aitem ${open ? 'is-open' : ''}`}>
            <div className="aitem__head">
              <button type="button" className="aitem__title" aria-expanded={open} onClick={() => setOpenIndex(open ? null : i)}>
                <strong>{item[section.titleField] || 'Untitled'}</strong>
                {section.subtitleField && item[section.subtitleField] && <span> · {item[section.subtitleField]}</span>}
              </button>
              <div className="aitem__tools">
                <button type="button" className="aicon" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ChevronUp size={16} /></button>
                <button type="button" className="aicon" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down"><ChevronDown size={16} /></button>
                <button type="button" className="aicon aicon--danger" onClick={() => remove(i)} aria-label="Delete"><Trash2 size={16} /></button>
              </div>
            </div>
            {open && (
              <div className="aitem__body afields">
                {section.fields.map((f) => (
                  <Field key={f.name} field={f} value={item[f.name]} onChange={(v) => update(i, { ...item, [f.name]: v })} />
                ))}
              </div>
            )}
          </div>
        );
      })}
      <button type="button" className="abtn abtn--add" onClick={add}>
        <Plus size={16} aria-hidden="true" /> Add {section.label.replace(/s$/, '').toLowerCase()}
      </button>
    </div>
  );
}
