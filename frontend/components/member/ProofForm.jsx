'use client';

import { useEffect, useState } from 'react';
import Field from '@/components/forms/Field';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';

const css = `
.proof-form{display:grid;gap:18px}
.proof-form__photo{position:relative;display:grid;place-items:center;align-content:center;gap:10px;min-height:200px;border:1.5px dashed #9fb8a9;border-radius:16px;background:var(--mint);font-weight:500;text-align:center;overflow:hidden;cursor:pointer}
.proof-form__photo svg{color:var(--green)}
.proof-form__photo input{position:absolute;inset:0;opacity:0;cursor:pointer}
.proof-form__photo img{width:100%;height:240px;object-fit:cover}
.proof-form__photo:focus-within{outline:3px solid var(--green);outline-offset:2px}
.proof-form__note{padding:14px 18px;border-radius:14px;background:#fdf1cd;font-size:15px}
`;

// Shows the chosen photo. Sending it needs member accounts, so for now it stays on the
// visitor's device; connect submit() to the backend when accounts open.
export default function ProofForm({ taskTitle }) {
  const [preview, setPreview] = useState(null);
  const [tried, setTried] = useState(false);

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const submit = (event) => {
    event.preventDefault();
    setTried(true);
  };

  return (
    <form className="proof-form" onSubmit={submit} aria-label={`Proof for: ${taskTitle}`}>
      <Style id="proof-form" css={css} />
      <label className="proof-form__photo">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element -- local preview, nothing to optimise
          <img src={preview} alt="Your photo" />
        ) : (
          <>
            <Icon name="upload" size={32} />
            Add a photo
          </>
        )}
        <input
          type="file"
          name="photo"
          accept="image/*"
          required
          aria-label="Photo"
          onChange={(event) => {
            const file = event.target.files[0];
            setPreview(file ? URL.createObjectURL(file) : null);
          }}
        />
      </label>
      <Field label="Where" name="place" required placeholder="Street, sector or landmark" />
      <Field label="When" name="date" type="date" required />
      <Field label="Note" name="note" type="textarea" placeholder="What did you see or do?" />
      {tried && (
        <p className="proof-form__note" role="alert">
          Nothing was sent. Proof can be posted once member accounts open.
        </p>
      )}
      <Button type="submit" full>
        Submit for checking
      </Button>
    </form>
  );
}
