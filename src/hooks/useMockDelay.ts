import { useState, useEffect } from 'react';

export function useMockDelay(minMs = 300, maxMs = 800, trigger = true) {
  const [loading, setLoading] = useState(trigger);

  useEffect(() => {
    if (!trigger) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
    const timeout = setTimeout(() => setLoading(false), delay);
    return () => clearTimeout(timeout);
  }, [trigger, minMs, maxMs]);

  return loading;
}

export function mockDelay<T>(data: T, minMs = 300, maxMs = 800): Promise<T> {
  const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise(resolve => setTimeout(() => resolve(data), delay));
}
