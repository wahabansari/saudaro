'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { UNREACHABLE_MESSAGE } from './api';

export interface RemoteState<T> {
  data: T | undefined;
  error: string | null;
  /** True while a request is in flight; `data` still holds the previous result so lists do not flash empty. */
  loading: boolean;
  reload: () => void;
}

/**
 * Loads data from the API for the given key. A newer request cancels the older one, the previous result stays on
 * screen while the next one loads, and failures become a message instead of an unhandled rejection.
 * `load` must only change when `key` does (it is read through a ref).
 */
export function useRemote<T>(key: string, load: (signal: AbortSignal) => Promise<T>): RemoteState<T> {
  const [data, setData] = useState<T | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const loadRef = useRef(load);
  loadRef.current = load;

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    loadRef
      .current(controller.signal)
      .then((result) => {
        setData(result);
        setError(null);
        setLoading(false);
      })
      .catch((cause: unknown) => {
        if (controller.signal.aborted) return;
        setError(cause instanceof Error ? cause.message : UNREACHABLE_MESSAGE);
        setLoading(false);
      });
    return () => controller.abort();
  }, [key, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  return { data, error, loading, reload };
}
