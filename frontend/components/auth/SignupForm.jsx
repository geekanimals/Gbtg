'use client';

import { useState } from 'react';
import RequestForm from '@/components/forms/RequestForm';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { partnerGroups } from '@/data/partnerGroups';
import { problems } from '@/data/problems';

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

// Step 1: what bothers you. Step 2: who you are.
export default function SignupForm({ firstProblem }) {
  const [step, setStep] = useState(1);
  const [chosen, setChosen] = useState(
    problems.some((problem) => problem.id === firstProblem) ? [firstProblem] : [],
  );

  const toggle = (id) =>
    setChosen((now) => (now.includes(id) ? now.filter((item) => item !== id) : [...now, id]));

  const names = problems
    .filter((problem) => chosen.includes(problem.id))
    .map((problem) => problem.shortName)
    .join(', ');

  return (
    <div className="signup-form">
      <Style id="signup-form" css={css} />
      <p className="signup-form__step">Step {step} of 2</p>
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
          <RequestForm
            subject="I want to join the movement"
            submitLabel="Join the movement"
            extraAnswers={[{ label: 'Problems', value: names }]}
            fields={[
              { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
              {
                name: 'email',
                label: 'Email',
                type: 'email',
                required: true,
                autoComplete: 'email',
              },
              { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
              {
                name: 'role',
                label: 'I am from',
                type: 'select',
                required: true,
                options: partnerGroups.map((group) => group.name).reverse(),
              },
              {
                name: 'area',
                label: 'Sector or area',
                required: true,
                placeholder: 'For example, Sector 45',
              },
            ]}
          />
          <Button variant="line" full onClick={() => setStep(1)}>
            Back
          </Button>
        </>
      )}
    </div>
  );
}
