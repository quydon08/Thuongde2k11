
import React, { useState, useEffect } from 'react';

export function useLocal<T,>(key: string, init: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [state, set] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : init;
    } catch {
      return init;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch(e) {
      console.error("Failed to save state to localStorage", e);
    }
  }, [key, state]);

  return [state, set];
}
