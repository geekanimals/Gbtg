'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import AppTitle from '@/components/layout/AppTitle';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import ConfirmButton from '@/components/ui/ConfirmButton';
import Loading from '@/components/ui/Loading';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import { api } from '@/lib/api';
import { refreshWebsite } from '@/lib/refreshWebsite';
import { useApi } from '@/lib/useApi';
import { useAdmin } from './AdminFrame';
import InputGrid from './ContentInput';
import { websiteLink } from './contentLinks';
import { toSections } from './editorSections';

const css = `
.content-editor{display:grid;gap:24px}
.content-editor__error{font-size:15px;font-weight:500;color:var(--red)}
.save-bar{position:sticky;bottom:16px;z-index:10;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px;padding:14px 16px 14px 24px;border:1px solid var(--line);border-radius:18px;background:#fff;box-shadow:0 10px 30px rgba(18,61,42,.12)}
.save-bar p{flex:1 1 200px;font-size:15px;font-weight:500}
.save-bar p[data-tone=error]{color:var(--red)}
.save-bar p[data-tone=good]{color:var(--green-strong)}
.save-bar p[data-tone=quiet]{font-weight:400;color:var(--mute)}
`;

// Empty lines of a list are only there while typing.
const withoutEmptyLines = (value) => {
  if (Array.isArray(value)) {
    return value
      .filter((item) => typeof item !== 'string' || item.trim())
      .map((item) => withoutEmptyLines(item));
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, inner]) => [key, withoutEmptyLines(inner)]),
    );
  }
  return value;
};

// "questions.2.answer" belongs to the field "questions". The entry's number helps to find it.
function toFieldErrors(fields = {}) {
  const errors = {};
  for (const [name, text] of Object.entries(fields)) {
    const [field, index] = name.split('.');
    errors[field] ??= index === undefined ? text : `Entry ${Number(index) + 1}: ${text}`;
  }
  return errors;
}

// The change is saved already. If this fails, the website follows within a minute by itself.
const updateWebsite = () => refreshWebsite().catch(() => {});

function EditorForm({ kind, item }) {
  const router = useRouter();
  const { base } = useAdmin();
  const apiPath = `/admin/content/${kind.name}`;
  const listPath = kind.single ? `${base}/content` : `${base}/content/${kind.name}`;
  const [values, setValues] = useState(() =>
    Object.fromEntries(
      kind.fields.map((field) => [field.name, item ? item[field.name] : field.default]),
    ),
  );
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ tone: 'quiet', text: 'No changes yet' });
  const [isChanged, setIsChanged] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const sections = useMemo(
    () => toSections(kind.fields.filter((field) => !(kind.fixed && field.name === 'slug'))),
    [kind],
  );

  // The browser asks before a page with unsaved changes is closed.
  useEffect(() => {
    if (!isChanged) return undefined;
    const ask = (event) => event.preventDefault();
    window.addEventListener('beforeunload', ask);
    return () => window.removeEventListener('beforeunload', ask);
  }, [isChanged]);

  const change = (name, value) => {
    setValues((now) => ({ ...now, [name]: value }));
    setIsChanged(true);
    setStatus({ tone: 'quiet', text: 'Not saved yet' });
  };

  const save = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setErrors({});
    try {
      const answer = await api(item ? `${apiPath}/${item.id}` : apiPath, {
        method: item ? 'PUT' : 'POST',
        body: withoutEmptyLines(values),
      });
      await updateWebsite();
      setIsChanged(false);
      if (item) {
        setStatus({ tone: 'good', text: 'Saved. The website shows it now.' });
        setValues((now) => ({ ...now, slug: answer.item.slug }));
      } else {
        router.push(listPath);
      }
    } catch (error) {
      setErrors(toFieldErrors(error.fields));
      setStatus({ tone: 'error', text: error.message });
    }
    setIsSaving(false);
  };

  const remove = async () => {
    try {
      await api(`${apiPath}/${item.id}`, { method: 'DELETE' });
      await updateWebsite();
      setIsChanged(false);
      router.push(listPath);
    } catch (error) {
      setStatus({ tone: 'error', text: error.message });
    }
  };

  return (
    <form className="content-editor" onSubmit={save}>
      <Style id="content-editor" css={css} />
      {sections.map((section) => {
        const [first] = section.fields;
        const isList = first.type === 'rows' || first.type === 'blocks';
        return (
          <Panel key={section.title + first.name} title={section.title}>
            {section.help && <p className="muted">{section.help}</p>}
            {isList && errors[first.name] && (
              <p className="content-editor__error" role="alert">
                {errors[first.name]}
              </p>
            )}
            <InputGrid fields={section.fields} values={values} errors={errors} onChange={change} />
          </Panel>
        );
      })}
      <div className="save-bar">
        <p data-tone={status.tone} role="status">
          {status.text}
        </p>
        <div className="actions">
          {item && !kind.fixed && <ConfirmButton onConfirm={remove}>Remove</ConfirmButton>}
          <Button type="submit" small disabled={isSaving}>
            {isSaving ? 'Saving…' : 'Save'}
          </Button>
        </div>
      </div>
    </form>
  );
}

// id: the entry to change, or "new".
export default function ContentEditor({ name, id }) {
  const { base } = useAdmin();
  const isNew = id === 'new';
  const kinds = useApi('/admin/content');
  const entry = useApi(isNew ? null : `/admin/content/${name}/${id}`);
  const kind = kinds.data?.resources.find((resource) => resource.name === name);
  const item = entry.data?.item;

  if (!kind || (!isNew && !item)) {
    return <Loading error={kinds.error || entry.error} onRetry={entry.reload} />;
  }
  const isPage = kind.single;
  const title = isPage ? kind.label : isNew ? 'Add new' : item[kind.titleField];
  const link = item && websiteLink(name, item);
  return (
    <>
      <div>
        <Breadcrumb
          items={[
            { label: 'Content', href: `${base}/content` },
            ...(isPage ? [] : [{ label: kind.label, href: `${base}/content/${name}` }]),
            { label: title },
          ]}
        />
      </div>
      <AppTitle title={title}>
        {link && (
          <Button href={link} variant="line" small icon="external-link" target="_blank">
            See it on the website
          </Button>
        )}
      </AppTitle>
      <EditorForm kind={kind} item={item} />
    </>
  );
}
