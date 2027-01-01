import { createContext, useContext, useSyncExternalStore } from 'react';

export type Mode = 'light' | 'dark';

export interface ModeContextValue {
  mode: Mode;
  setMode: (mode: Mode) => void;
}

export const ModeContext = createContext<ModeContextValue>({ mode: 'light', setMode: () => {} });

export function useMode(): ModeContextValue {
  return useContext(ModeContext);
}

const MODE_STORAGE_KEY = 'hp-mode';
const listeners = new Set<() => void>();
let current: Mode | undefined;

function getMode(): Mode {
  if (current === undefined) {
    try {
      current = localStorage.getItem(MODE_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      current = 'light';
    }
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setStoredMode(mode: Mode) {
  current = mode;
  try {
    localStorage.setItem(MODE_STORAGE_KEY, mode);
  } catch {
    // ignore
  }
  listeners.forEach((listener) => listener());
}

/** The prerendered HTML is always light, so a stored dark mode applies right after hydration. */
export function useStoredMode(): Mode {
  return useSyncExternalStore(subscribe, getMode, () => 'light');
}
