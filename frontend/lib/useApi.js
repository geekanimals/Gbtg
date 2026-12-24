'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from './api';

// Reads one address: const { data, error, reload, setData } = useApi('/me/overview');
// data stays null until the answer is here. Pass null as the path to wait.
export function useApi(path) {
  const [result, setResult] = useState({});
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (!path) return undefined;
    let isCurrent = true;
    api(path).then(
      (data) => isCurrent && setResult({ path, data }),
      (error) => isCurrent && setResult({ path, error }),
    );
    return () => {
      isCurrent = false;
    };
  }, [path, round]);

  const isReady = result.path === path;
  return {
    data: (isReady && result.data) || null,
    error: (isReady && result.error) || null,
    reload: useCallback(() => setRound((value) => value + 1), []),
    setData: (data) => setResult({ path, data }),
  };
}

// Reads a list page by page: { items, error, hasMore, loadMore, reload, setItems, first }
// first is the whole first answer, for lists that send something extra.
export function usePages(path) {
  const { data, error, reload, setData } = useApi(path);
  const [isLoading, setIsLoading] = useState(false);
  const [moreError, setMoreError] = useState(null);

  const loadMore = async () => {
    setIsLoading(true);
    setMoreError(null);
    try {
      const page = await api(`${path}${path.includes('?') ? '&' : '?'}before=${data.next}`);
      setData({ ...data, items: [...data.items, ...page.items], next: page.next });
    } catch (problem) {
      setMoreError(problem);
    }
    setIsLoading(false);
  };

  return {
    first: data,
    items: data?.items || null,
    error: error || moreError,
    hasMore: Boolean(data?.next),
    isLoading,
    loadMore,
    reload,
    setItems: (items) => setData({ ...data, items }),
  };
}
