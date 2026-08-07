/**
 * pucMinasData — Grade curricular de Ciência da Computação PUC Minas.
 * Campus Coração Eucarístico — Ingresso 2025.
 * 8 períodos, ~40 disciplinas obrigatórias + optativas.
 */

export const courseInfo = {
  name: 'Ciência da Computação',
  university: 'PUC Minas',
  campus: 'Coração Eucarístico',
  degree: 'Bacharelado',
  totalSemesters: 8,
  startYear: 2025,
  startSemester: 1,
  totalCredits: 3000,
};

/**
 * Grade curricular organizada por período.
 * Cada disciplina possui:
 * - id: identificador único
 * - name: nome da disciplina
 * - code: código da disciplina
 * - credits: carga horária em horas
 * - prerequisites: array de ids de pré-requisitos
 * - type: 'obrigatoria' | 'optativa'
 * - area: área de conhecimento
 */
export const curriculum = [
  {
    semester: 1,
    subjects: [
      { id: 'calc1', name: 'Cálculo I', code: 'MAT001', credits: 80, prerequisites: [], type: 'obrigatoria', area: 'Matemática' },
      { id: 'aeds1', name: 'Algoritmos e Estruturas de Dados I', code: 'CC001', credits: 80, prerequisites: [], type: 'obrigatoria', area: 'Computação' },
      { id: 'icc', name: 'Introdução à Ciência da Computação', code: 'CC002', credits: 40, prerequisites: [], type: 'obrigatoria', area: 'Computação' },
      { id: 'mat-disc', name: 'Matemática Discreta', code: 'MAT002', credits: 80, prerequisites: [], type: 'obrigatoria', area: 'Matemática' },
      { id: 'fil', name: 'Filosofia e Ética', code: 'HUM001', credits: 40, prerequisites: [], type: 'obrigatoria', area: 'Humanidades' },
    ],
  },
  {
    semester: 2,
    subjects: [
      { id: 'calc2', name: 'Cálculo II', code: 'MAT003', credits: 80, prerequisites: ['calc1'], type: 'obrigatoria', area: 'Matemática' },
      { id: 'aeds2', name: 'Algoritmos e Estruturas de Dados II', code: 'CC003', credits: 80, prerequisites: ['aeds1'], type: 'obrigatoria', area: 'Computação' },
      { id: 'poo', name: 'Programação Orientada a Objetos', code: 'CC004', credits: 80, prerequisites: ['aeds1'], type: 'obrigatoria', area: 'Computação' },
      { id: 'gaal', name: 'Geometria Analítica e Álgebra Linear', code: 'MAT004', credits: 80, prerequisites: [], type: 'obrigatoria', area: 'Matemática' },
      { id: 'log', name: 'Lógica Computacional', code: 'CC005', credits: 40, prerequisites: ['mat-disc'], type: 'obrigatoria', area: 'Computação' },
    ],
  },
  {
    semester: 3,
    subjects: [
      { id: 'aeds3', name: 'Algoritmos e Estruturas de Dados III', code: 'CC006', credits: 80, prerequisites: ['aeds2'], type: 'obrigatoria', area: 'Computação' },
      { id: 'bd1', name: 'Banco de Dados I', code: 'CC007', credits: 80, prerequisites: ['aeds2'], type: 'obrigatoria', area: 'Computação' },
      { id: 'est-prob', name: 'Estatística e Probabilidade', code: 'MAT005', credits: 80, prerequisites: ['calc1'], type: 'obrigatoria', area: 'Matemática' },
      { id: 'oc', name: 'Organização de Computadores', code: 'CC008', credits: 80, prerequisites: [], type: 'obrigatoria', area: 'Hardware' },
      { id: 'tg', name: 'Teoria dos Grafos', code: 'CC009', credits: 40, prerequisites: ['mat-disc', 'aeds2'], type: 'obrigatoria', area: 'Computação' },
    ],
  },
  {
    semester: 4,
    subjects: [
      { id: 'es1', name: 'Engenharia de Software I', code: 'CC010', credits: 80, prerequisites: ['poo'], type: 'obrigatoria', area: 'Engenharia' },
      { id: 'so', name: 'Sistemas Operacionais', code: 'CC011', credits: 80, prerequisites: ['oc', 'aeds3'], type: 'obrigatoria', area: 'Sistemas' },
      { id: 'lft', name: 'Linguagens Formais e Teoria da Computação', code: 'CC012', credits: 80, prerequisites: ['aeds3', 'log'], type: 'obrigatoria', area: 'Teoria' },
      { id: 'ac', name: 'Arquitetura de Computadores', code: 'CC013', credits: 80, prerequisites: ['oc'], type: 'obrigatoria', area: 'Hardware' },
      { id: 'ti2', name: 'Trabalho Interdisciplinar II', code: 'CC014', credits: 40, prerequisites: ['aeds3'], type: 'obrigatoria', area: 'Projeto' },
    ],
  },
  {
    semester: 5,
    subjects: [
      { id: 'redes', name: 'Redes de Computadores', code: 'CC015', credits: 80, prerequisites: ['so'], type: 'obrigatoria', area: 'Redes' },
      { id: 'comp', name: 'Compiladores', code: 'CC016', credits: 80, prerequisites: ['lft'], type: 'obrigatoria', area: 'Teoria' },
      { id: 'es2', name: 'Engenharia de Software II', code: 'CC017', credits: 80, prerequisites: ['es1'], type: 'obrigatoria', area: 'Engenharia' },
      { id: 'bd2', name: 'Banco de Dados II', code: 'CC018', credits: 40, prerequisites: ['bd1'], type: 'obrigatoria', area: 'Computação' },
      { id: 'plp', name: 'Paradigmas de Linguagens de Programação', code: 'CC019', credits: 40, prerequisites: ['aeds3', 'lft'], type: 'obrigatoria', area: 'Computação' },
    ],
  },
  {
    semester: 6,
    subjects: [
      { id: 'ia', name: 'Inteligência Artificial', code: 'CC020', credits: 80, prerequisites: ['aeds3', 'est-prob'], type: 'obrigatoria', area: 'IA' },
      { id: 'sd', name: 'Sistemas Distribuídos', code: 'CC021', credits: 80, prerequisites: ['redes', 'so'], type: 'obrigatoria', area: 'Sistemas' },
      { id: 'cg', name: 'Computação Gráfica', code: 'CC022', credits: 80, prerequisites: ['gaal', 'aeds3'], type: 'obrigatoria', area: 'Computação' },
      { id: 'ti4', name: 'Trabalho Interdisciplinar IV', code: 'CC023', credits: 40, prerequisites: [], type: 'obrigatoria', area: 'Projeto' },
      { id: 'opt1', name: 'Optativa I', code: 'OPT001', credits: 40, prerequisites: [], type: 'optativa', area: 'Optativa' },
    ],
  },
  {
    semester: 7,
    subjects: [
      { id: 'seg', name: 'Segurança e Auditoria de Sistemas', code: 'CC024', credits: 80, prerequisites: ['redes'], type: 'obrigatoria', area: 'Segurança' },
      { id: 'tcc1', name: 'Trabalho de Conclusão de Curso I', code: 'CC025', credits: 40, prerequisites: [], type: 'obrigatoria', area: 'Projeto' },
      { id: 'top1', name: 'Tópicos em Computação I', code: 'CC026', credits: 80, prerequisites: [], type: 'obrigatoria', area: 'Computação' },
      { id: 'opt2', name: 'Optativa II', code: 'OPT002', credits: 40, prerequisites: [], type: 'optativa', area: 'Optativa' },
      { id: 'opt3', name: 'Optativa III', code: 'OPT003', credits: 40, prerequisites: [], type: 'optativa', area: 'Optativa' },
    ],
  },
  {
    semester: 8,
    subjects: [
      { id: 'tcc2', name: 'Trabalho de Conclusão de Curso II', code: 'CC027', credits: 40, prerequisites: ['tcc1'], type: 'obrigatoria', area: 'Projeto' },
      { id: 'top2', name: 'Tópicos em Computação II', code: 'CC028', credits: 80, prerequisites: [], type: 'obrigatoria', area: 'Computação' },
      { id: 'opt4', name: 'Optativa IV', code: 'OPT004', credits: 40, prerequisites: [], type: 'optativa', area: 'Optativa' },
      { id: 'opt5', name: 'Optativa V', code: 'OPT005', credits: 40, prerequisites: [], type: 'optativa', area: 'Optativa' },
      { id: 'estagio', name: 'Estágio Supervisionado', code: 'CC029', credits: 160, prerequisites: [], type: 'obrigatoria', area: 'Profissional' },
    ],
  },
];

/**
 * Helpers
 */
export function getAllSubjects() {
  return curriculum.flatMap(sem => sem.subjects);
}

export function getSubjectById(id) {
  return getAllSubjects().find(s => s.id === id);
}

export function getSubjectsBySemester(semester) {
  return curriculum.find(s => s.semester === semester)?.subjects || [];
}

export function getTotalCredits() {
  return getAllSubjects().reduce((sum, s) => sum + s.credits, 0);
}

/**
 * Calcula o período ideal baseado na data de ingresso.
 */
export function getIdealSemester(startYear = 2025, startSemester = 1) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const currentSem = currentMonth <= 6 ? 1 : 2;

  const elapsed = (currentYear - startYear) * 2 + (currentSem - startSemester);
  return Math.min(Math.max(elapsed + 1, 1), 8);
}
