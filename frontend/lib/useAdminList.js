'use client';

import { useState } from 'react';
import { api } from './api';
import { usePages } from './useApi';

// usePages() for the admin panel, with the changes that every list needs.
export function useAdminList(path) {
  const pages = usePages(path);
  const [message, setMessage] = useState(null); // { tone, text }

  // Like act(), but the caller shows the error, for example beside a form.
  const send = async (address, options, after) => {
    const answer = await api(address, options);
    if (after) pages.setItems(after(pages.items, answer));
    window.dispatchEvent(new Event('admin-changed')); // the menu counts again
  };

  // Sends a change. `after` gets the answer and says what the list shows next; done is the message.
  const act = async (address, options, after, done) => {
    setMessage(null);
    try {
      await send(address, options, after);
      if (done) setMessage({ tone: 'good', text: done });
      return true;
    } catch (error) {
      setMessage({ tone: 'error', text: error.message });
      return false;
    }
  };

  return { pages, message, act, send };
}

export const without = (id) => (items) => items.filter((item) => item.id !== id);
export const withItem = (items, { item }) =>
  items.map((old) => (old.id === item.id ? { ...old, ...item } : old));
