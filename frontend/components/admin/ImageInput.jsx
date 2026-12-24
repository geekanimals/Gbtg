'use client';

import { useId, useState } from 'react';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { api } from '@/lib/api';
import { shrinkPhoto } from '@/lib/shrinkPhoto';

const css = `
.image-input{display:grid;gap:8px;min-width:0}
.image-input__label{font-size:14px;font-weight:500}
.image-input__label i{font-style:normal;font-weight:400;color:var(--mute)}
.image-input__box{display:grid;grid-template-columns:180px minmax(0,1fr);gap:20px;align-items:center;padding:16px;border:1px solid var(--line);border-radius:14px;background:#fff}
.image-input__preview{display:grid;place-items:center;height:120px;border-radius:10px;overflow:hidden;background:var(--soft);color:var(--mute)}
.image-input__preview img{width:100%;height:100%;object-fit:contain}
.image-input__side{display:grid;gap:10px;font-size:14px;color:var(--mute);overflow-wrap:anywhere}
.image-input__upload{position:relative}
.image-input__upload input{position:absolute;inset:0;width:100%;opacity:0;cursor:pointer}
.image-input__upload:focus-within{border-radius:999px;outline:3px solid var(--green);outline-offset:2px}
.image-input__error{font-weight:500;color:var(--red)}
@media(max-width:640px){.image-input__box{grid-template-columns:minmax(0,1fr)}}
`;

// Uploads a photo or a PDF and keeps its address.
export default function ImageInput({ field, value, error, onChange }) {
  const id = useId();
  const [status, setStatus] = useState(''); // '' | 'sending' | an error to show
  const isImage = field.type === 'image';
  const isSending = status === 'sending';

  const upload = async (event) => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    setStatus('sending');
    try {
      const form = new FormData();
      form.set('file', await shrinkPhoto(file));
      const { url } = await api('/admin/uploads', { body: form });
      onChange(url);
      setStatus('');
    } catch (problem) {
      setStatus(problem.message);
    }
  };

  return (
    <div className="image-input" role="group" aria-labelledby={id}>
      <Style id="image-input" css={css} />
      <span className="image-input__label" id={id}>
        {field.label} {!field.required && <i>(optional)</i>}
      </span>
      <div className="image-input__box">
        <div className="image-input__preview">
          {isImage && value ? (
            // eslint-disable-next-line @next/next/no-img-element -- small preview in the admin panel
            <img src={value} alt="" />
          ) : (
            <Icon name={isImage ? 'image' : 'file-text'} size={30} />
          )}
        </div>
        <div className="image-input__side">
          <div className="actions">
            <span className="image-input__upload">
              <Button variant="line" small icon="upload" tabIndex={-1} disabled={isSending}>
                {isSending ? 'Uploading…' : value ? 'Change' : 'Upload'}
              </Button>
              <input
                type="file"
                aria-label={`Upload: ${field.label}`}
                accept={isImage ? 'image/jpeg,image/png,image/webp' : 'application/pdf'}
                disabled={isSending}
                onChange={upload}
              />
            </span>
            {value && !isImage && (
              <Button href={value} variant="line" small target="_blank">
                Open
              </Button>
            )}
            {value && !field.required && (
              <Button variant="line" small onClick={() => onChange('')}>
                Remove
              </Button>
            )}
          </div>
          {(error || (status && !isSending)) && (
            <p className="image-input__error" role="alert">
              {error || status}
            </p>
          )}
          <p>{field.help || (isImage ? 'JPG, PNG or WebP, up to 10 MB' : 'PDF, up to 10 MB')}</p>
        </div>
      </div>
    </div>
  );
}
