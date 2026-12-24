'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AccountForm from '@/components/auth/AccountForm';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Notice from '@/components/ui/Notice';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import { problems } from '@/data/problems';
import { api } from '@/lib/api';
import EmailCheckNotice from './EmailCheckNotice';
import { useMember } from './MemberProvider';

const css = `
.profile{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:24px;align-items:start}
.profile>div{display:grid;gap:24px}
.profile__choices{display:flex;flex-wrap:wrap;gap:10px;padding:0;border:0}
.profile__choices legend{margin-bottom:10px;font-size:14px;font-weight:500}
.profile__choices label{position:relative;display:flex;align-items:center;gap:8px;min-height:42px;padding:8px 16px;border:1px solid #c4d1c9;border-radius:999px;font-size:14px;font-weight:500;cursor:pointer}
.profile__choices label svg{color:var(--choice)}
.profile__choices input{position:absolute;inset:0;opacity:0;cursor:pointer}
.profile__choices label:has(:checked){border-color:var(--choice);background:var(--choice);color:#fff}
.profile__choices label:has(:checked) svg{color:#fff}
.profile__choices label:has(:focus-visible){outline:3px solid var(--green);outline-offset:2px}
.profile__check{display:flex;align-items:flex-start;gap:12px;cursor:pointer}
.profile__check input{flex:none;width:22px;height:22px;margin-top:2px;accent-color:var(--green-strong)}
`;

const passwordFields = [
  {
    name: 'current',
    label: 'Current password',
    type: 'password',
    required: true,
    autoComplete: 'current-password',
  },
  {
    name: 'password',
    label: 'New password',
    type: 'password',
    required: true,
    minLength: 8,
    autoComplete: 'new-password',
    help: 'At least 8 characters. Your other devices will be logged out.',
  },
];

const passwordToDelete = {
  name: 'password',
  label: 'Your password',
  type: 'password',
  required: true,
  autoComplete: 'current-password',
};
// For members who only use Google.
const emailToDelete = {
  name: 'email',
  label: 'Type your email address to confirm',
  type: 'email',
  required: true,
  autoComplete: 'off',
};

export default function ProfileView({ groupNames, isNew }) {
  const router = useRouter();
  const { user, setUser, logOut } = useMember();
  const [chosen, setChosen] = useState(user.problems);
  const [isListed, setIsListed] = useState(user.showOnLeaderboard);
  const [saved, setSaved] = useState(''); // 'details' | 'password'
  const [isDeleting, setIsDeleting] = useState(false);

  const saveDetails = async (values) => {
    setSaved('');
    const answer = await api('/me', {
      method: 'PATCH',
      body: { ...values, problems: chosen, showOnLeaderboard: isListed },
    });
    setUser({ ...user, ...answer.user });
    setSaved('details');
  };

  const savePassword = async (values) => {
    setSaved('');
    await api('/me/password', { body: values });
    setUser({ ...user, hasPassword: true });
    setSaved('password');
  };

  const deleteAccount = async (values) => {
    await api('/me', { method: 'DELETE', body: values });
    setUser(null);
    router.push('/');
  };

  const toggle = (id) =>
    setChosen((now) => (now.includes(id) ? now.filter((item) => item !== id) : [...now, id]));

  return (
    <>
      <EmailCheckNotice />
      {isNew && !user.from && (
        <Notice tone="good">
          Welcome, {user.name.split(' ')[0]}! Two more things: who you are, and the problems you
          care about.
        </Notice>
      )}
      <div className="profile">
        <Style id="profile" css={css} />
        <Panel title="My details">
          <AccountForm
            submitLabel="Save"
            onSend={saveDetails}
            fields={[
              { name: 'name', label: 'Full name', required: true, defaultValue: user.name },
              { name: 'phone', label: 'Phone', type: 'tel', defaultValue: user.phone },
              {
                name: 'from',
                label: 'I am from',
                type: 'select',
                options: groupNames,
                defaultValue: user.from,
              },
              { name: 'area', label: 'Sector or area', defaultValue: user.area },
            ]}
            extra={
              <>
                {' '}
                <fieldset className="profile__choices">
                  <legend>Problems I care about</legend>
                  {problems.map((problem) => (
                    <label key={problem.id} style={{ '--choice': problem.color }}>
                      <input
                        type="checkbox"
                        checked={chosen.includes(problem.id)}
                        onChange={() => toggle(problem.id)}
                      />
                      <Icon name={problem.icon} size={18} />
                      {problem.shortName}
                    </label>
                  ))}
                </fieldset>
                <label className="profile__check">
                  <input
                    type="checkbox"
                    checked={isListed}
                    onChange={(event) => setIsListed(event.target.checked)}
                  />
                  <span>
                    Show me on the leaderboard and in the member lists of my groups, as “Asha V.”
                    with my area
                  </span>
                </label>
              </>
            }
          >
            {saved === 'details' && (
              <Notice tone="good">
                Your details are saved. <Link href="/dashboard">Open my dashboard</Link>
              </Notice>
            )}
          </AccountForm>
        </Panel>

        <div>
          <Panel title="My account">
            <p className="muted">{user.email}</p>
            <div className="actions">
              <Button
                variant="line"
                onClick={async () => {
                  await logOut();
                  router.push('/');
                }}
              >
                Log out
              </Button>
            </div>
          </Panel>
          {user.from && user.from !== 'Residents' && (
            <Panel title="My organisation">
              <p className="muted">
                {user.organisation?.name || 'Add the organisation you speak for.'}
              </p>
              <div className="actions">
                <Button href="/organisation" variant="line">
                  {user.organisation ? 'Open my organisation' : 'Add my organisation'}
                </Button>
              </div>
            </Panel>
          )}
          <Panel title={user.hasPassword ? 'Change my password' : 'Set a password'}>
            {!user.hasPassword && (
              <p className="muted">
                You log in with Google. With a password you can also log in with your email.
              </p>
            )}
            <AccountForm
              key={saved} // empties the fields after saving
              fields={user.hasPassword ? passwordFields : passwordFields.slice(1)}
              submitLabel={user.hasPassword ? 'Change password' : 'Set password'}
              onSend={savePassword}
            />
            {saved === 'password' && <Notice tone="good">Your password is changed.</Notice>}
          </Panel>
          <Panel title="Delete my account">
            <p className="muted">
              This removes your details, photos, posts and points for good. It cannot be undone.
            </p>
            {isDeleting ? (
              <AccountForm
                submitLabel="Delete my account for good"
                onSend={deleteAccount}
                fields={[user.hasPassword ? passwordToDelete : emailToDelete]}
              >
                <Button variant="line" full onClick={() => setIsDeleting(false)}>
                  Keep my account
                </Button>
              </AccountForm>
            ) : (
              <div className="actions">
                <Button variant="line" onClick={() => setIsDeleting(true)}>
                  Delete my account
                </Button>
              </div>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}
