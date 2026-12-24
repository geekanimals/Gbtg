'use client';

import { useState } from 'react';
import Field from '@/components/forms/Field';
import AppTitle from '@/components/layout/AppTitle';
import Button from '@/components/ui/Button';
import Loading from '@/components/ui/Loading';
import Notice from '@/components/ui/Notice';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import { api } from '@/lib/api';
import { refreshWebsite } from '@/lib/refreshWebsite';
import { useApi } from '@/lib/useApi';

const css = `
.settings-form{display:grid;gap:24px;max-width:760px}
.settings-form__score{display:grid;gap:22px}
.settings-form__score .field:first-child{max-width:320px}
.settings-form__badge{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
@media(max-width:640px){.settings-form__badge{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 12px;padding-top:18px;border-top:1px solid var(--line)}.settings-form__badge>:last-child{grid-column:1/-1}}
.settings-form__first{max-width:320px}
`;

export default function SettingsView() {
  const { data, error, reload, setData } = useApi('/admin/settings');
  const [message, setMessage] = useState(null); // { tone, text }
  const [isSaving, setIsSaving] = useState(false);

  const save = async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setIsSaving(true);
    setMessage(null);
    try {
      const answer = await api('/admin/settings', {
        method: 'PUT',
        body: {
          cityScore: values.cityScore === '' ? null : values.cityScore,
          cityScoreNote: values.cityScoreNote,
          firstLevel: values.firstLevel,
          checkComments: values.checkComments === 'yes',
          badges: data.settings.badges.map((_, index) => ({
            name: values[`name${index}`],
            level: values[`level${index}`],
            points: values[`points${index}`],
          })),
        },
      });
      await refreshWebsite().catch(() => {}); // it follows by itself within a minute
      setData(answer);
      setMessage({ tone: 'good', text: 'Settings saved.' });
    } catch (problem) {
      setMessage({ tone: 'error', text: problem.message });
    }
    setIsSaving(false);
  };

  return (
    <>
      <AppTitle title="Settings" text="The city score, levels and badges, and comments." />
      {!data && <Loading error={error} onRetry={reload} />}
      {data && (
        <form className="settings-form" onSubmit={save}>
          <Style id="settings-form" css={css} />
          <Panel title="City score">
            <div className="settings-form__score">
              <Field
                label="Score, 0 to 100"
                name="cityScore"
                type="number"
                min={0}
                max={100}
                defaultValue={data.settings.cityScore ?? ''}
                help="Leave it empty to show “Not scored yet”."
              />
              <Field
                label="Where the score comes from"
                name="cityScoreNote"
                type="textarea"
                maxLength={500}
                defaultValue={data.settings.cityScoreNote}
              />
            </div>
          </Panel>
          <Panel title="Levels and badges">
            <p className="muted">
              A member gets the badge and the level as soon as the points are reached.
            </p>
            <div className="settings-form__first">
              <Field
                label="Everyone starts as"
                name="firstLevel"
                required
                maxLength={40}
                defaultValue={data.settings.firstLevel}
              />
            </div>
            {data.settings.badges.map((badge, index) => (
              <div className="settings-form__badge" key={index}>
                <Field
                  label={`Badge ${index + 1}`}
                  name={`name${index}`}
                  required
                  maxLength={40}
                  defaultValue={badge.name}
                />
                <Field
                  label="Level"
                  name={`level${index}`}
                  required
                  maxLength={40}
                  defaultValue={badge.level}
                />
                <Field
                  label="Points needed"
                  name={`points${index}`}
                  type="number"
                  min={1}
                  required
                  defaultValue={badge.points}
                />
              </div>
            ))}
          </Panel>
          <Panel title="Groups">
            <div className="settings-form__first">
              <Field
                label="Comments under posts"
                name="checkComments"
                type="select"
                required
                options={[
                  { value: 'yes', label: 'Show after the team has checked' },
                  { value: 'no', label: 'Show at once' },
                ]}
                defaultValue={data.settings.checkComments ? 'yes' : 'no'}
              />
            </div>
          </Panel>
          {message && <Notice tone={message.tone}>{message.text}</Notice>}
          <div className="actions">
            <Button type="submit" disabled={isSaving}>
              {isSaving ? 'Saving…' : 'Save settings'}
            </Button>
          </div>
        </form>
      )}
    </>
  );
}
