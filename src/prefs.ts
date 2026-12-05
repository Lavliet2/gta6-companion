import { useEffect, useState } from 'react';

const KEY = 'gta6-companion-ui';

export type UiPrefs = {
  hideFound: boolean;
};

const defaults: UiPrefs = {
  hideFound: true
};

const listeners = new Set<() => void>();

export function readUiPrefs(): UiPrefs {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...defaults };
    const parsed = JSON.parse(raw) as Partial<UiPrefs> & { hideCompleted?: boolean };
    return {
      hideFound: parsed.hideFound ?? parsed.hideCompleted ?? defaults.hideFound
    };
  } catch {
    return { ...defaults };
  }
}

export function writeUiPrefs(patch: Partial<UiPrefs>) {
  localStorage.setItem(KEY, JSON.stringify({ ...readUiPrefs(), ...patch }));
  listeners.forEach((fn) => fn());
}

export function useUiPref<K extends keyof UiPrefs>(key: K): [UiPrefs[K], (value: UiPrefs[K]) => void] {
  const [value, setValue] = useState(() => readUiPrefs()[key]);
  useEffect(() => {
    const sync = () => setValue(readUiPrefs()[key]);
    listeners.add(sync);
    const onStorage = (event: StorageEvent) => {
      if (event.key === KEY) sync();
    };
    window.addEventListener('storage', onStorage);
    return () => {
      listeners.delete(sync);
      window.removeEventListener('storage', onStorage);
    };
  }, [key]);
  return [
    value,
    (next) => {
      writeUiPrefs({ [key]: next });
    }
  ];
}
