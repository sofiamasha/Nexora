import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { courseInfo, curriculum, getIdealSemester } from '../data/pucMinasData';

/**
 * graduationStore — Gerencia o progresso da graduação (PUC Minas CC).
 */
export const useGraduationStore = create(
  persist(
    (set, get) => ({
      courseInfo,
      curriculum,
      
      // { subjectId: 'status' }
      // status: 'completed' | 'in-progress' | 'pending'
      subjectStatus: {},
      
      // Setup Profile
      startYear: 2025,
      startSemester: 1,
      currentSemester: 1,

      // Actions
      setSubjectStatus: (subjectId, status) => set((state) => ({
        subjectStatus: { ...state.subjectStatus, [subjectId]: status }
      })),
      
      setStartTerm: (year, semester) => set({
        startYear: year,
        startSemester: semester,
        currentSemester: getIdealSemester(year, semester)
      }),

      // Computations
      getProgress: () => {
        const state = get();
        const allSubjects = curriculum.flatMap(s => s.subjects);
        let completedCredits = 0;
        let totalCredits = courseInfo.totalCredits;
        
        allSubjects.forEach(sub => {
          if (state.subjectStatus[sub.id] === 'completed') {
            completedCredits += sub.credits;
          }
        });

        return {
          completedCredits,
          totalCredits,
          percentage: Math.round((completedCredits / totalCredits) * 100),
          idealSemester: getIdealSemester(state.startYear, state.startSemester),
          completedCount: Object.values(state.subjectStatus).filter(s => s === 'completed').length,
          inProgressCount: Object.values(state.subjectStatus).filter(s => s === 'in-progress').length,
          totalCount: allSubjects.length
        };
      }
    }),
    {
      name: 'learning-os-graduation'
    }
  )
);
