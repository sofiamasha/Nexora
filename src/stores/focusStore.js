import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * focusStore — Controle da Sessão de Estudo (foco).
 */
export const useFocusStore = create(
  persist(
    (set, get) => ({
      // ── Current Session ──
      isActive: false,
      currentSubjectId: null,
      goal: '',             // Objetivo da sessão atual
      notes: '',            // Anotações da sessão atual
      startTime: null,
      elapsed: 0,          // seconds
      pauseCount: 0,
      pauseReasons: [],     // [{ reason, timestamp }]
      isPaused: false,
      pauseStartTime: null,
      totalPauseTime: 0,    // seconds

      // ── Pomodoro Settings ──
      pomodoroEnabled: false,
      pomodoroDuration: 25 * 60,  // 25min default
      breakDuration: 5 * 60,       // 5min default
      longBreakDuration: 15 * 60,  // 15min default
      pomodorosCompleted: 0,
      isBreak: false,

      // ── Actions ──
      setGoal: (goal) => set({ goal }),
      setNotes: (notes) => set({ notes }),

      startSession: (subjectId, goal = '') => set({
        isActive: true,
        currentSubjectId: subjectId,
        goal,
        notes: '',
        startTime: Date.now(),
        elapsed: 0,
        pauseCount: 0,
        pauseReasons: [],
        isPaused: false,
        pauseStartTime: null,
        totalPauseTime: 0,
        pomodorosCompleted: 0,
        isBreak: false,
      }),

      tick: () => set((state) => {
        if (!state.isActive || state.isPaused) return state;
        return { elapsed: state.elapsed + 1 };
      }),

      pause: () => set({
        isPaused: true,
        pauseStartTime: Date.now(),
      }),

      resume: (reason) => set((state) => {
        const pauseTime = state.pauseStartTime
          ? (Date.now() - state.pauseStartTime) / 1000
          : 0;

        return {
          isPaused: false,
          pauseStartTime: null,
          pauseCount: state.pauseCount + 1,
          totalPauseTime: state.totalPauseTime + pauseTime,
          pauseReasons: reason
            ? [...state.pauseReasons, { reason, timestamp: new Date().toISOString() }]
            : state.pauseReasons,
        };
      }),

      completePomodoro: () => set((state) => ({
        pomodorosCompleted: state.pomodorosCompleted + 1,
        isBreak: true,
      })),

      endBreak: () => set({ isBreak: false }),

      endSession: () => {
        const state = get();
        const sessionData = {
          subjectId: state.currentSubjectId,
          goal: state.goal,
          notes: state.notes,
          startedAt: state.startTime ? new Date(state.startTime).toISOString() : null,
          endedAt: new Date().toISOString(),
          duration: state.elapsed,
          totalPauseTime: state.totalPauseTime,
          pauseCount: state.pauseCount,
          pauseReasons: state.pauseReasons,
          pomodorosCompleted: state.pomodorosCompleted,
          focusScore: state.elapsed > 0
            ? Math.round(((state.elapsed - state.totalPauseTime) / state.elapsed) * 100)
            : 0,
        };

        set({
          isActive: false,
          currentSubjectId: null,
          goal: '',
          notes: '',
          startTime: null,
          elapsed: 0,
          isPaused: false,
          pauseStartTime: null,
        });

        return sessionData;
      },

      togglePomodoro: () => set((state) => ({
        pomodoroEnabled: !state.pomodoroEnabled,
      })),

      setPomodoroSettings: (settings) => set(settings),
    }),
    {
      name: 'learning-os-focus',
      partialize: (state) => ({
        pomodoroEnabled: state.pomodoroEnabled,
        pomodoroDuration: state.pomodoroDuration,
        breakDuration: state.breakDuration,
        longBreakDuration: state.longBreakDuration,
      }),
    }
  )
);
