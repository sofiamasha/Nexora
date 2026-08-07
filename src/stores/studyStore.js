import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * studyStore — Dados de estudo, plano, sessões.
 */
export const useStudyStore = create(
  persist(
    (set, get) => ({
      // ── Study Plan ──
      plan: [],
      // Cada item: { id, subjectId, date, startTime, duration, priority, completed, type }

      // ── Study Sessions (completed) ──
      sessions: [],
      // Cada sessão: { id, subjectId, startedAt, endedAt, duration, focusScore, pauseReasons }

      // ── Actions — Plan ──
      setPlan: (plan) => set({ plan }),

      addPlanItem: (item) => set((state) => ({
        plan: [...state.plan, {
          id: crypto.randomUUID(),
          completed: false,
          createdAt: new Date().toISOString(),
          ...item,
        }],
      })),

      completePlanItem: (id) => set((state) => ({
        plan: state.plan.map(p =>
          p.id === id ? { ...p, completed: true } : p
        ),
      })),

      removePlanItem: (id) => set((state) => ({
        plan: state.plan.filter(p => p.id !== id),
      })),

      // ── Actions — Sessions ──
      addSession: (session) => set((state) => ({
        sessions: [
          {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            ...session,
          },
          ...state.sessions,
        ],
      })),

      // ── Analytics ──
      getTotalHoursThisWeek: () => {
        const now = new Date();
        const weekStart = new Date(now);
        weekStart.setDate(now.getDate() - now.getDay());
        weekStart.setHours(0, 0, 0, 0);

        const sessions = get().sessions || [];
        const totalSecs = sessions
          .filter(s => s && s.startedAt && !isNaN(new Date(s.startedAt).getTime()) && new Date(s.startedAt) >= weekStart)
          .reduce((sum, s) => sum + (Number(s.duration) || 0), 0);
        return totalSecs / 3600;
      },

      getTotalSecondsToday: () => {
        const todayStr = new Date().toISOString().split('T')[0];
        const sessions = get().sessions || [];
        return sessions
          .filter(s => s && s.startedAt && s.startedAt.startsWith(todayStr))
          .reduce((sum, s) => sum + (Number(s.duration) || 0), 0);
      },

      getTotalSecondsThisWeek: () => {
        const now = new Date();
        const weekStart = new Date(now);
        weekStart.setDate(now.getDate() - now.getDay());
        weekStart.setHours(0, 0, 0, 0);

        const sessions = get().sessions || [];
        return sessions
          .filter(s => s && s.startedAt && !isNaN(new Date(s.startedAt).getTime()) && new Date(s.startedAt) >= weekStart)
          .reduce((sum, s) => sum + (Number(s.duration) || 0), 0);
      },

      getTotalSecondsForSubject: (subjectId) => {
        if (!subjectId) return 0;
        const sessions = get().sessions || [];
        return sessions
          .filter(s => s && s.subjectId === subjectId)
          .reduce((sum, s) => sum + (Number(s.duration) || 0), 0);
      },

      getSessionsBySubject: (subjectId, days = 30) => {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        return (get().sessions || []).filter(s =>
          s && s.subjectId === subjectId && s.startedAt && new Date(s.startedAt) >= cutoff
        );
      },

      getTodaySessions: () => {
        const today = new Date().toISOString().split('T')[0];
        return (get().sessions || []).filter(s =>
          s && s.startedAt && s.startedAt.startsWith(today)
        );
      },

      getStreak: () => {
        const sessions = get().sessions || [];
        if (sessions.length === 0) return 0;

        let streak = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 0; i <= 365; i++) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];

          const hasSession = sessions.some(s =>
            s && s.startedAt && s.startedAt.startsWith(dateStr)
          );

          if (hasSession) {
            streak++;
          } else if (i > 0) {
            break;
          }
        }

        return streak;
      },
    }),
    {
      name: 'learning-os-study',
    }
  )
);
