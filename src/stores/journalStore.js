import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * journalStore — Registros do Diário Inteligente.
 * Humor, energia, sono, motivação, ansiedade, observações.
 */
export const useJournalStore = create(
  persist(
    (set, get) => ({
      entries: [],
      // Cada entry: {
      //   id, date, mood (1-5), energy (1-5), motivation (1-5),
      //   anxiety (1-5), sleepHours, sleepQuality (1-5),
      //   notes, createdAt
      // }

      addEntry: (entry) => set((state) => ({
        entries: [
          {
            id: crypto.randomUUID(),
            date: new Date().toISOString().split('T')[0],
            createdAt: new Date().toISOString(),
            ...entry,
          },
          ...state.entries,
        ],
      })),

      updateEntry: (id, updates) => set((state) => ({
        entries: state.entries.map(e =>
          e.id === id ? { ...e, ...updates } : e
        ),
      })),

      getTodayEntry: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().entries.find(e => e.date === today);
      },

      getRecentEntries: (days = 7) => {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        return get().entries.filter(e => new Date(e.createdAt) >= cutoff);
      },

      // ── Pattern Analysis ──
      getAverageMood: (days = 7) => {
        const recent = get().getRecentEntries(days);
        if (recent.length === 0) return null;
        return recent.reduce((sum, e) => sum + (e.mood || 0), 0) / recent.length;
      },

      getAverageEnergy: (days = 7) => {
        const recent = get().getRecentEntries(days);
        if (recent.length === 0) return null;
        return recent.reduce((sum, e) => sum + (e.energy || 0), 0) / recent.length;
      },

      getAverageSleep: (days = 7) => {
        const recent = get().getRecentEntries(days);
        if (recent.length === 0) return null;
        return recent.reduce((sum, e) => sum + (e.sleepHours || 0), 0) / recent.length;
      },
    }),
    {
      name: 'learning-os-journal',
    }
  )
);
