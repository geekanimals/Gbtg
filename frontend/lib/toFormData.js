import { shrinkPhoto } from './shrinkPhoto';

// { text, photo: File } -> the form with its file, ready for api(). Photos are made smaller and
// an empty file input is left out.
export async function toFormData(values) {
  const form = new FormData();
  for (const [name, value] of Object.entries(values)) {
    if (!(value instanceof File)) form.set(name, value);
    else if (value.size > 0) form.set(name, await shrinkPhoto(value));
  }
  return form;
}
