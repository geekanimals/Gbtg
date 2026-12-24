'use client';

import { useState } from 'react';
import AccountForm from '@/components/auth/AccountForm';
import Button from '@/components/ui/Button';
import ConfirmButton from '@/components/ui/ConfirmButton';
import EmptyState from '@/components/ui/EmptyState';
import Notice from '@/components/ui/Notice';
import Panel from '@/components/ui/Panel';
import { api } from '@/lib/api';
import { useMember } from './MemberProvider';

const messages = {
  pending: ['info', 'Our team is checking this. Your posts show the name after that.'],
  verified: ['good', 'Verified. Your posts and ideas show this name beside yours.'],
};

export default function OrganisationView() {
  const { user, setUser } = useMember();
  const [error, setError] = useState('');
  const organisation = user.organisation || {};
  const [tone, text] = messages[user.organisationStatus] || [];

  if (!user.from || user.from === 'Residents') {
    return (
      <Panel>
        <EmptyState
          icon="building-2"
          title="This is for organisations"
          text="Do you speak for an NGO, a company, a school or a government office? Choose it under “I am from” in your profile first."
        >
          <Button href="/profile">Open my profile</Button>
        </EmptyState>
      </Panel>
    );
  }

  const save = async (values) => {
    const answer = await api('/me/organisation', { method: 'PUT', body: values });
    setUser({ ...user, ...answer.user });
  };
  const remove = async () => {
    try {
      const answer = await api('/me/organisation', { method: 'DELETE' });
      setUser({ ...user, ...answer.user });
    } catch (problem) {
      setError(problem.message);
    }
  };

  return (
    <Panel title="Who I speak for">
      {tone && <Notice tone={tone}>{text}</Notice>}
      {user.organisationStatus === 'returned' && (
        <Notice tone="error">Please change this and save again: {user.organisationReason}</Notice>
      )}
      {error && <Notice tone="error">{error}</Notice>}
      <div style={{ maxWidth: 640 }}>
        <AccountForm
          key={organisation.name || 'new'}
          submitLabel="Save and send for checking"
          onSend={save}
          fields={[
            {
              name: 'name',
              label: 'Name of the organisation',
              required: true,
              maxLength: 120,
              defaultValue: organisation.name,
            },
            {
              name: 'title',
              label: 'Your role there',
              required: true,
              maxLength: 80,
              placeholder: 'For example, CSR manager',
              defaultValue: organisation.title,
            },
            {
              name: 'website',
              label: 'Website',
              type: 'url',
              placeholder: 'https://',
              defaultValue: organisation.website,
            },
            {
              name: 'about',
              label: 'What it does for the city',
              type: 'textarea',
              maxLength: 1000,
              defaultValue: organisation.about,
            },
          ]}
        />
      </div>
      {user.organisation && (
        <div className="actions">
          <ConfirmButton onConfirm={remove}>Remove my organisation</ConfirmButton>
        </div>
      )}
    </Panel>
  );
}
