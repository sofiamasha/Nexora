import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const usePlannerStore = create(
  persist(
    (set) => ({
      tasks: [
        { id: '1', title: 'Ler capítulo 5 de SO', completed: false, priority: 'high', subjectId: 'so' },
        { id: '2', title: 'Fazer lista de exercícios de grafos', completed: true, priority: 'medium', subjectId: 'tg' },
      ],
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, { ...task, id: Date.now().toString(), completed: false }] })),
      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
      })),
      removeTask: (id) => set((state) => ({ tasks: state.tasks.filter(t => t.id !== id) })),
    }),
    { name: 'learning-os-planner' }
  )
);
