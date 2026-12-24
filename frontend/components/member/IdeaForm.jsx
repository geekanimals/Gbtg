'use client';

import AccountForm from '@/components/auth/AccountForm';
import PhotoInput from '@/components/forms/PhotoInput';
import { problems } from '@/data/problems';
import { api } from '@/lib/api';
import { toFormData } from '@/lib/toFormData';

const textLabels = {
  campaign: 'What do you want to do, where and when?',
  solution: 'How does it work, and what does it need?',
  blog: 'Your text',
};

// Writes a new campaign, solution or blog, or changes one that is not online yet.
export default function IdeaForm({ kind, idea, onSaved }) {
  const isBlog = kind === 'blog';
  const save = async (values) => {
    const { item } = await api(idea ? `/me/ideas/${idea.id}` : '/me/ideas', {
      method: idea ? 'PUT' : 'POST',
      body: await toFormData({ ...values, kind }),
    });
    onSaved(item);
  };
  return (
    <AccountForm
      submitLabel="Send for checking"
      onSend={save}
      fields={[
        {
          name: 'title',
          label: 'Title',
          required: true,
          minLength: 5,
          maxLength: 120,
          defaultValue: idea?.title,
        },
        {
          name: 'problem',
          label: 'Problem',
          type: 'select',
          required: true,
          options: problems.map((problem) => ({ value: problem.id, label: problem.name })),
          defaultValue: idea?.problem || '',
        },
        {
          name: 'text',
          label: textLabels[kind],
          type: 'textarea',
          rows: isBlog ? 14 : 7,
          required: true,
          minLength: 40,
          maxLength: 12000,
          help: isBlog
            ? 'Leave an empty line between paragraphs. Your full name is shown as the writer.'
            : 'Others see your first name and the first letter of your last name.',
          defaultValue: idea?.text,
        },
        ...(isBlog
          ? []
          : [
              {
                name: 'place',
                label: 'Place',
                maxLength: 200,
                placeholder: 'Street, sector or landmark',
                defaultValue: idea?.place,
              },
              {
                name: 'help',
                label: 'What help do you need?',
                maxLength: 500,
                placeholder: 'For example, ten volunteers and gloves',
                defaultValue: idea?.help,
              },
            ]),
      ]}
      extra={<PhotoInput required={isBlog} saved={idea?.photo} />}
    />
  );
}
