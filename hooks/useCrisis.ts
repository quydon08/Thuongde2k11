
import { useMemo } from 'react';
import { crisisKeywords } from '../constants';

export function useCrisis(text: string): string | null {
  return useMemo(() => {
    if (!text) return null;
    const lowerText = text.toLowerCase();
    const hit = crisisKeywords.find(k => lowerText.includes(k));
    return hit || null;
  }, [text]);
}
