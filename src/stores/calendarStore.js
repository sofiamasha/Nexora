import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCalendarStore = create(
  persist(
    (set) => ({
      events: [
        { id: '1', title: 'Prova de Cálculo II', date: '2026-08-15', type: 'exam', subjectId: 'calc2' },
        { id: '2', title: 'Entrega Trabalho Prático (AEDS)', date: '2026-08-20', type: 'assignment', subjectId: 'aeds2' },
      ],
      addEvent: (event) => set((state) => ({ events: [...state.events, { ...event, id: Date.now().toString() }] })),
      removeEvent: (id) => set((state) => ({ events: state.events.filter(e => e.id !== id) })),
    }),
    { name: 'learning-os-calendar' }
  )
);
