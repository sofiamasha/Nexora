import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * userStore — Dados do usuário e preferências.
 */
export const useUserStore = create(
  persist(
    (set, get) => ({
      // ── Profile ──
      name: '',
      avatar: null,
      isOnboarded: false,

      // ── Subjects (matérias cadastradas) ──
      subjects: [],
      // Cada matéria: { id, name, color, icon, mastery, totalHours, nextReview, exams: [] }

      // ── Actions ──
      setName: (name) => set({ name }),
      setOnboarded: () => set({ isOnboarded: true }),

      addSubject: (subject) => set((state) => ({
        subjects: [...state.subjects, {
          id: crypto.randomUUID(),
          mastery: 0,
          totalHours: 0,
          nextReview: null,
          exams: [],
          createdAt: new Date().toISOString(),
          ...subject,
        }],
      })),

      updateSubject: (id, updates) => set((state) => ({
        subjects: state.subjects.map(s =>
          s.id === id ? { ...s, ...updates } : s
        ),
      })),

      removeSubject: (id) => set((state) => ({
        subjects: state.subjects.filter(s => s.id !== id),
      })),

      getSubject: (id) => get().subjects.find(s => s.id === id),
    }),
    {
      name: 'learning-os-user',
    }
  )
);
