'use client';

import { useState } from 'react';
import Button from './Button';

// Asks once more in the same place before something is removed.
export default function ConfirmButton({ children, question = 'Yes, remove', onConfirm, ...rest }) {
  const [isAsking, setIsAsking] = useState(false);
  if (!isAsking) {
    return (
      <Button variant="line" small onClick={() => setIsAsking(true)} {...rest}>
        {children}
      </Button>
    );
  }
  return (
    <>
      <Button
        variant="danger"
        small
        onClick={() => {
          setIsAsking(false);
          onConfirm();
        }}
      >
        {question}
      </Button>
      <Button variant="line" small onClick={() => setIsAsking(false)}>
        Keep
      </Button>
    </>
  );
}
