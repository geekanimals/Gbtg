'use client';

import { useState } from 'react';
import Style from '@/components/ui/Style';
import { problems } from '@/data/problems';
import RequestForm from './RequestForm';

const css = `
.donation-form{display:grid;gap:22px}
.donation-form fieldset{border:0;padding:0;min-width:0}
.donation-form legend{margin-bottom:10px;padding:0;font-size:14px;font-weight:500}
.donation-form__often{display:grid;grid-template-columns:1fr 1fr;padding:6px;border-radius:999px;background:var(--soft)}
.donation-form__amounts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:12px}
.donation-form__amounts span{text-align:center;line-height:1.3}
.donation-form__amounts small{display:block;margin-top:4px;font-size:13px;font-weight:400;color:var(--mute)}
.donation-form label.choice{position:relative;display:flex;align-items:center;justify-content:center;min-height:50px;padding:8px;font-weight:500;cursor:pointer}
.donation-form label.choice input{position:absolute;inset:0;opacity:0;cursor:pointer}
.donation-form__often label.choice{border-radius:999px;font-size:15px}
.donation-form__often label.choice:has(:checked){background:var(--deep);color:#fff}
.donation-form__amounts label.choice{min-height:78px;border:1px solid #c4d1c9;border-radius:14px;font-size:17px;font-weight:600}
.donation-form__amounts label.choice:has(:checked){border-color:var(--green-strong);background:var(--mint);box-shadow:inset 0 0 0 1px var(--green-strong)}
.donation-form label.choice:has(:focus-visible){outline:3px solid var(--green);outline-offset:2px}
.donation-form__note{padding:14px 18px;border-radius:14px;background:#fdf1cd;font-size:15px}
`;

// There is no payment partner yet, so this collects a pledge and takes no money.
// amounts: [{ title: '₹100', text: 'Residents' }]
export default function DonationForm({ amounts }) {
  const choices = [...amounts, { title: 'Other', text: 'You decide' }];
  const [often, setOften] = useState('One time');
  const [amount, setAmount] = useState(choices[0].title);

  return (
    <div className="donation-form">
      <Style id="donation-form" css={css} />
      <p className="donation-form__note">
        Online payment is not open yet. Tell us what you would like to give and we will write to you
        with the way to pay.
      </p>
      <fieldset>
        <legend>How often</legend>
        <div className="donation-form__often">
          {['One time', 'Every month'].map((option) => (
            <label className="choice" key={option}>
              <input
                type="radio"
                name="often"
                checked={often === option}
                onChange={() => setOften(option)}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Amount</legend>
        <div className="donation-form__amounts">
          {choices.map(({ title: option, text }) => (
            <label className="choice" key={option}>
              <input
                type="radio"
                name="amount"
                checked={amount === option}
                onChange={() => setAmount(option)}
              />
              <span>
                {option}
                <small>{text}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <RequestForm
        type="donation"
        subject="I want to donate"
        submitLabel={amount === 'Other' ? 'Send my pledge' : `Pledge ${amount}`}
        extraAnswers={[
          { name: 'often', label: 'How often', value: often },
          { name: 'amount', label: 'Amount', value: amount },
        ]}
        fields={[
          ...(amount === 'Other'
            ? [{ name: 'other', label: 'Your amount in ₹', type: 'number', min: 1, required: true }]
            : []),
          {
            name: 'support',
            label: 'Support',
            type: 'select',
            required: true,
            options: ['Where it is needed most', ...problems.map((p) => p.shortName)],
          },
          { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
          { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
        ]}
      />
    </div>
  );
}
