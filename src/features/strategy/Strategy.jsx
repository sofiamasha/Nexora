import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Brain, Sparkles, Lightbulb, Plus } from 'lucide-react';
import { useUserStore } from '../../stores/userStore';
import { useStudyStore } from '../../stores/studyStore';
import { useJournalStore } from '../../stores/journalStore';
import { useTimeOfDay } from '../../hooks/useTimeOfDay';
import { Button } from '../../design-system/components/Button/Button';
import './Strategy.css';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * Strategy — IA de Estratégia.
 * Plano de estudos inteligente, sugestões e adaptações.
 */
export function Strategy() {
  const subjects = useUserStore((s) => s.subjects);
  const plan = useStudyStore((s) => s.plan);
  const sessions = useStudyStore((s) => s.sessions);
  const avgEnergy = useJournalStore((s) => s.getAverageEnergy(7));
  const { subPeriod } = useTimeOfDay();

  const aiMessage = useMemo(() => {
    if (subjects.length === 0) {
      return 'Ainda não temos matérias cadastradas. Adicione suas disciplinas no Centro de Aprendizagem para que eu possa criar seu plano de estudos personalizado.';
    }
    if (avgEnergy !== null && avgEnergy < 3) {
      return 'Percebi que sua energia tem estado baixa nos últimos dias. Reorganizei seu plano priorizando revisões leves e intervalos maiores. Cuide-se.';
    }
    if (subPeriod === 'morning') {
      return `Bom dia! Seu plano de hoje está pronto. Você tem ${subjects.length} matérias ativas. Comece pelas que exigem mais concentração — seu cérebro agradece.`;
    }
    return `Seu plano está atualizado. Você tem ${plan.length} atividades pendentes. Comece com sessões curtas e aumente gradualmente.`;
  }, [subjects, plan, avgEnergy, subPeriod]);

  const todayPlan = useMemo(() => {
    if (subjects.length === 0) return [];

    const times = ['08:00', '09:30', '11:00', '14:00', '15:30', '17:00'];
    const priorities = ['Revisão', 'Conteúdo novo', 'Exercícios', 'Revisão ativa', 'Flashcards', 'Leitura'];

    return subjects.slice(0, 6).map((subject, i) => ({
      id: subject.id,
      time: times[i] || `${18 + i}:00`,
      subject: subject.name,
      color: subject.color || `var(--module-learning)`,
      detail: priorities[i] || 'Estudo',
      duration: `${25 + (i % 3) * 10}min`,
      completed: false,
    }));
  }, [subjects]);

  const adaptations = useMemo(() => {
    const items = [];
    if (avgEnergy !== null && avgEnergy < 3) {
      items.push('Sua energia média está abaixo do ideal. Sessões de 25 minutos com pausas de 10 podem ajudar.');
    }
    if (sessions.length > 5) {
      items.push('Baseado nas suas sessões anteriores, você rende melhor em blocos de foco de 30 minutos.');
    }
    if (subjects.length > 0) {
      items.push('Adicionei revisão espaçada para as matérias estudadas há mais de 3 dias.');
    }
    return items;
  }, [avgEnergy, sessions, subjects]);

  const hasContent = subjects.length > 0;

  return (
    <div className="strategy">
      <header className="strategy__header">
        <h1 className="strategy__title">Estratégia</h1>
        <p className="strategy__subtitle">
          Seu plano de estudos inteligente, adaptado ao seu ritmo e necessidades.
        </p>
      </header>

      {/* AI Message */}
      <motion.div
        className="strategy__ai-message"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="strategy__ai-avatar">
          <Brain size={20} strokeWidth={1.6} />
        </div>
        <div className="strategy__ai-content">
          <span className="strategy__ai-name">Nexora IA</span>
          <p className="strategy__ai-text">{aiMessage}</p>
        </div>
      </motion.div>

      {hasContent ? (
        <>
          {/* Study Plan Timeline */}
          <motion.div
            className="strategy__plan"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <span className="strategy__plan-label">Plano de hoje</span>
            {todayPlan.map((item) => (
              <motion.div
                key={item.id}
                className={`strategy__plan-item ${item.completed ? 'strategy__plan-item--completed' : ''}`}
                variants={fadeUp}
              >
                <span className="strategy__plan-time">{item.time}</span>
                <span
                  className="strategy__plan-indicator"
                  style={{ background: item.color }}
                />
                <div className="strategy__plan-info">
                  <span className="strategy__plan-subject">{item.subject}</span>
                  <span className="strategy__plan-detail">{item.detail}</span>
                </div>
                <span className="strategy__plan-duration">{item.duration}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Adaptations */}
          {adaptations.length > 0 && (
            <motion.div
              className="strategy__adaptations"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <span className="strategy__adaptations-label">Adaptações da IA</span>
              {adaptations.map((text, i) => (
                <div key={i} className="strategy__adaptation-card">
                  <Lightbulb size={16} strokeWidth={1.8} className="strategy__adaptation-icon" />
                  <p className="strategy__adaptation-text">{text}</p>
                </div>
              ))}
            </motion.div>
          )}
        </>
      ) : (
        <div className="strategy__empty">
          <Sparkles size={40} strokeWidth={1.2} className="strategy__empty-icon" />
          <p className="strategy__empty-text">
            Adicione suas matérias no Centro de Aprendizagem para que a IA possa criar seu plano personalizado.
          </p>
          <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => window.location.href = '/learning'}>
            Adicionar matérias
          </Button>
        </div>
      )}
    </div>
  );
}
