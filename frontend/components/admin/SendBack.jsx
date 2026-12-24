'use client';

import { useState } from 'react';
import AccountForm from '@/components/auth/AccountForm';
import Button from '@/components/ui/Button';

const fields = [
  {
    name: 'reason',
    label: 'Reason (the member reads this)',
    type: 'textarea',
    required: true,
    maxLength: 500,
  },
];

// The buttons under something that waits for a check. "Send back" first asks for a reason; an
// error is shown in that form. onApprove is left out when it is approved already.
export default function SendBack({ approveLabel, sendBackLabel, onApprove, onSendBack, children }) {
  const [isAsking, setIsAsking] = useState(false);
  if (isAsking) {
    return (
      <AccountForm
        submitLabel="Send back"
        onSend={({ reason }) => onSendBack(reason)}
        fields={fields}
      >
        <Button variant="line" full onClick={() => setIsAsking(false)}>
          Cancel
        </Button>
      </AccountForm>
    );
  }
  return (
    <div className="actions">
      {onApprove && (
        <Button small onClick={onApprove}>
          {approveLabel}
        </Button>
      )}
      {onSendBack && (
        <Button variant="line" small onClick={() => setIsAsking(true)}>
          {sendBackLabel}
        </Button>
      )}
      {children}
    </div>
  );
}
