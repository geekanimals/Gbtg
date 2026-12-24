'use client';

import { useEffect, useState } from 'react';

// Text of a search box, and the same text a moment after the typing stops (for the backend).
export function useSearch() {
  const [text, setText] = useState('');
  const [settled, setSettled] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => setSettled(text.trim()), 350);
    return () => clearTimeout(timer);
  }, [text]);
  return { text, setText, settled };
}

// { status: 'new', search: '' } -> "?status=new"
export function toQuery(values) {
  const filled = Object.entries(values).filter(([, value]) => value);
  return filled.length > 0 ? `?${new URLSearchParams(filled)}` : '';
}
