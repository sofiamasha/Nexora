import { create } from 'zustand';
import { analyzeStudyPatterns, analyzeSubjects, generateLearningProfile, generateProactiveInsights, generateRadarAlerts } from '../services/aiEngine';
import { useStudyStore } from './studyStore';
import { useJournalStore } from './journalStore';
import { useUserStore } from './userStore';

/**
 * aiStore — Gerencia o estado e o cache dos insights da IA.
 * Faz a ponte entre as stores locais e o aiEngine.
 */
export const useAiStore = create((set, get) => ({
  patterns: null,
  subjectAnalysis: [],
  profile: null,
  insights: [],
  alerts: [],
  lastAnalysis: null,

  /**
   * Executa a análise comportamental e atualiza o estado.
   * Pode ser chamado no boot do app ou após ações significativas.
   */
  runAnalysis: () => {
    // Get data from other stores
    const studyStore = useStudyStore.getState();
    const journalStore = useJournalStore.getState();
    const userStore = useUserStore.getState();

    const sessions = studyStore.sessions || [];
    const entries = journalStore.entries || [];
    const subjects = userStore.subjects || [];
    const userName = userStore.name || 'Estudante';

    // Se ainda não houver dados suficientes, não forçar análises falsas
    if (sessions.length < 3) {
      set({
        profile: {
          summary: 'Ainda estou coletando dados. Registre pelo menos 3 sessões de estudo para que eu possa gerar seu perfil.',
          traits: [],
          recommendations: []
        }
      });
      return;
    }

    // 1. Analisar Padrões
    const patterns = analyzeStudyPatterns(sessions, entries);

    // 2. Analisar Matérias
    const subjectAnalysis = analyzeSubjects(subjects, sessions);

    // 3. Gerar Perfil
    const profile = generateLearningProfile(patterns, subjectAnalysis, entries, userName);

    // 4. Gerar Insights Proativos
    const insights = generateProactiveInsights(patterns, subjectAnalysis, entries);

    // 5. Radar
    // TODO: Include events when calendarStore is ready
    const alerts = generateRadarAlerts(subjects, sessions, entries, []);

    set({
      patterns,
      subjectAnalysis,
      profile,
      insights,
      alerts,
      lastAnalysis: new Date().toISOString()
    });
  }
}));
