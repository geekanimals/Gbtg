'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';

const css = `
.photo-input{position:relative;display:grid;place-items:center;align-content:center;gap:10px;min-height:200px;border:1.5px dashed #9fb8a9;border-radius:16px;background:var(--mint);font-weight:500;text-align:center;overflow:hidden;cursor:pointer}
.photo-input svg{color:var(--green)}
.photo-input input{position:absolute;inset:0;opacity:0;cursor:pointer}
.photo-input img{width:100%;height:240px;object-fit:cover}
.photo-input:focus-within{outline:3px solid var(--green);outline-offset:2px}
`;

// A big box to add one photo, with a preview. saved: the address of a photo that is there already.
export default function PhotoInput({ name = 'photo', required = false, saved = '' }) {
  const [preview, setPreview] = useState(null);
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);
  const shown = preview || saved;

  return (
    <label className="photo-input">
      <Style id="photo-input" css={css} />
      {shown ? (
        // eslint-disable-next-line @next/next/no-img-element -- local preview, nothing to optimise
        <img src={shown} alt="Your photo" />
      ) : (
        <>
          <Icon name="upload" size={32} />
          {required ? 'Add a photo' : 'Add a photo (optional)'}
        </>
      )}
      <input
        type="file"
        name={name}
        // Named types make an iPhone send a JPG instead of its own format.
        accept="image/jpeg,image/png,image/webp"
        required={required && !saved}
        aria-label="Photo"
        onChange={(event) => {
          const file = event.target.files[0];
          setPreview(file ? URL.createObjectURL(file) : null);
        }}
      />
    </label>
  );
}
