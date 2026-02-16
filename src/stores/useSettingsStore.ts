import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  volume: number;
  ttsRate: number;
  parentPin: string;
  playerName: string;

  setVolume: (v: number) => void;
  setTtsRate: (r: number) => void;
  setParentPin: (pin: string) => void;
  setPlayerName: (name: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      volume: 0.8,
      ttsRate: 1.0,
      parentPin: '1234',
      playerName: 'Friend',

      setVolume: (v) => set({ volume: Math.max(0, Math.min(1, v)) }),
      setTtsRate: (r) => set({ ttsRate: Math.max(0.5, Math.min(1.5, r)) }),
      setParentPin: (pin) => set({ parentPin: pin }),
      setPlayerName: (name) => set({ playerName: name }),
    }),
    {
      name: 'word-garden-settings',
    }
  )
);
