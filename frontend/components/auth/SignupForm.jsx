'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useMember } from '@/components/member/MemberProvider';
import RequestForm from '@/components/forms/RequestForm';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { problems } from '@/data/problems';
import { api, hasBackend } from '@/lib/api';
import AccountForm from './AccountForm';
import CodeForm from './CodeForm';
import GoogleButton from './GoogleButton';

const css = `
.signup-form{display:grid;gap:22px}
.signup-form__step{font-size:15px;font-weight:500;color:var(--green-strong)}
.signup-form__choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;border:0;padding:0}
.signup-form__choices label{position:relative;display:flex;align-items:center;gap:12px;min-height:56px;padding:12px 16px;border:1px solid #c4d1c9;border-radius:14px;font-size:15px;font-weight:500;line-height:1.3;cursor:pointer;color:var(--ink)}
.signup-form__choices svg{flex:none;color:var(--choice)}
.signup-form__choices input{position:absolute;inset:0;opacity:0;cursor:pointer}
.signup-form__choices label:has(:checked){border-color:var(--choice);background:var(--choice);color:#fff}
.signup-form__choices label:has(:checked) svg{color:#fff}
.signup-form__choices label:has(:focus-visible){outline:3px solid var(--green);outline-offset:2px}
@media(max-width:480px){.signup-form__choices{grid-template-columns:minmax(0,1fr)}}
`;

const fieldsAboutYou = (groupNames) => [
  { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  {
    name: 'from',
    label: 'I am from',
    type: 'select',
    required: true,
    options: groupNames,
  },
  {
    name: 'area',
    label: 'Sector or area',
    required: true,
    placeholder: 'For example, Sector 45',
  },
];
const password = {
  name: 'password',
  label: 'Password',
  type: 'password',
  required: true,
  minLength: 8,
  autoComplete: 'new-password',
  help: 'At least 8 characters.',
};

// A phone may load the page again when the person comes back from the mail app, so the step is kept
// in this tab. Without storage the form simply starts again.
const waiting = {
  read() {
    try {
      const saved = JSON.parse(sessionStorage.getItem('signup'));
      return saved && Date.now() - saved.at < 55 * 60_000 ? { ...saved, waitSeconds: 0 } : null;
    } catch {
      return null;
    }
  },
  save(pending) {
    try {
      if (pending) sessionStorage.setItem('signup', JSON.stringify({ ...pending, at: Date.now() }));
      else sessionStorage.removeItem('signup');
    } catch {
      // private mode
    }
  },
};

// Step 1: what bothers you. Step 2: who you are. Step 3: the code from the email.
export default function SignupForm({ firstProblem, groupNames, hasGoogle }) {
  const aboutYou = fieldsAboutYou(groupNames);
  const router = useRouter();
  const { setUser } = useMember();
  const [step, setStep] = useState(1);
  const [chosen, setChosen] = useState(
    problems.some((problem) => problem.id === firstProblem) ? [firstProblem] : [],
  );

  const [filled, setFilled] = useState({}); // what was typed, for "Change my email"
  const [pending, setPending] = useState(null); // waiting for the code

  useEffect(() => {
    const saved = waiting.read();
    if (saved) queueMicrotask(() => setPending(saved));
  }, []);

  const toggle = (id) =>
    setChosen((now) => (now.includes(id) ? now.filter((item) => item !== id) : [...now, id]));

  const askForCode = async (values) => {
    const { password: _password, ...details } = values;
    const next = await api('/auth/signup', { body: { ...values, problems: chosen } });
    setFilled(details);
    waiting.save(next);
    setPending(next);
  };

  // The account exists only after the code from the email.
  const finish = (user) => {
    waiting.save(null);
    setUser(user);
    router.push('/dashboard');
  };

  const names = problems
    .filter((problem) => chosen.includes(problem.id))
    .map((problem) => problem.shortName)
    .join(', ');

  if (pending) {
    return (
      <div className="signup-form">
        <Style id="signup-form" css={css} />
        <p className="signup-form__step">Step 3 of 3</p>
        <CodeForm
          pending={pending}
          onDone={finish}
          onChangeEmail={() => {
            waiting.save(null);
            setPending(null);
            setStep(chosen.length > 0 ? 2 : 1);
          }}
        />
      </div>
    );
  }

  return (
    <div className="signup-form">
      <Style id="signup-form" css={css} />
      <p className="signup-form__step">
        Step {step} of {hasBackend ? 3 : 2}
      </p>
      {step === 1 ? (
        <>
          <div>
            <h1>What bothers you most?</h1>
            <p className="muted">Choose one or more.</p>
          </div>
          <fieldset className="signup-form__choices">
            <legend className="visually-hidden">Problems</legend>
            {problems.map((problem) => (
              <label key={problem.id} style={{ '--choice': problem.color }}>
                <input
                  type="checkbox"
                  checked={chosen.includes(problem.id)}
                  onChange={() => toggle(problem.id)}
                />
                <Icon name={problem.icon} />
                {problem.shortName}
              </label>
            ))}
          </fieldset>
          <Button full icon="arrow-right" disabled={chosen.length === 0} onClick={() => setStep(2)}>
            Continue
          </Button>
        </>
      ) : (
        <>
          <div>
            <h1>Tell us about you</h1>
            <p className="muted">You chose: {names}</p>
          </div>
          {hasGoogle && <GoogleButton />}
          {hasBackend ? (
            <AccountForm
              fields={[...aboutYou, password].map((field) => ({
                ...field,
                defaultValue: filled[field.name],
              }))}
              submitLabel="Send me a code"
              onSend={askForCode}
            >
              <p>
                Already a member? <Link href="/login">Log in</Link>
              </p>
            </AccountForm>
          ) : (
            <RequestForm
              subject="I want to join the movement"
              submitLabel="Join the movement"
              extraAnswers={[{ label: 'Problems', value: names }]}
              fields={aboutYou}
            />
          )}
          <Button variant="line" full onClick={() => setStep(1)}>
            Back
          </Button>
        </>
      )}
    </div>
  );
}
