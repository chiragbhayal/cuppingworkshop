import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE, WORKSHOP } from './data.js';

const API = import.meta.env.VITE_BOOKING_API || SITE.api;

/** Refresh published schedules on open pages and when visitors return to the tab. */
export function useWorkshopCatalog() {
  const [catalog, setCatalog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const pending = useRef(null);
  const refresh = useCallback(async () => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    try {
      const response = await fetch(`${API}/availability`, { cache: 'no-store', signal: controller.signal });
      const json = await response.json();
      if (!response.ok || !Array.isArray(json.data?.workshops?.[WORKSHOP.slug]?.batches)) throw new Error('Could not load workshop dates.');
      if (controller.signal.aborted) return;
      setCatalog(json.data);
      setError('');
    } catch (err) {
      if (controller.signal.aborted) return;
      setError('We could not load workshop dates. Please try again.');
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, 30000);
    const onVisible = () => { if (document.visibilityState === 'visible') refresh(); };
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(timer);
      pending.current?.abort();
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [refresh]);

  return { catalog, loading, error, refresh };
}
