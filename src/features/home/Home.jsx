import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mic, Play, Clock, Award, Calendar, CheckSquare,
  AlertCircle, Sparkles, Brain, ArrowRight, ShieldCheck, Volume2
} from 'lucide-react';
import { Greeting } from './components/Greeting';
import { Nucleus } from './components/Nucleus';
import { InsightWhisper } from './components/InsightWhisper';
import { ModuleOrbit } from './components/ModuleOrbit';
import { VoiceAssistantModal } from '../../components/Voice/VoiceAssistantModal';
import { useUserStore } from '../../stores/userStore';
import { useStudyStore } from '../../stores/studyStore';
import { useGraduationStore } from '../../stores/graduationStore';
import { useJournalStore } from '../../stores/journalStore';
import { useAiStore } from '../../stores/aiStore';
import { useCalendarStore } from '../../stores/calendarStore';
import { usePlannerStore } from '../../stores/plannerStore';
import { voiceAI } from '../../services/voiceAI';
import { Card } from '../../design-system/components/Card/Card';
import { Button } from '../../design-system/components/Button/Button';
import './Home.css';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Home() {
  const navigate = useNavigate();
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);

  const name = useUserStore(s => s.name);
  const subjects = useUserStore(s => s.subjects);
  const { getTotalHoursThisWeek, getStreak, sessions } = useStudyStore();
  const getGradProgress = useGraduationStore(s => s.getProgress);
  const entries = useJournalStore(s => s.entries);
  const { alerts, profile } = useAiStore();
  const events = useCalendarStore(s => s.events);
  const tasks = usePlannerStore(s => s.tasks);

  const totalHours = getTotalHoursThisWeek();
  const streak = getStreak();
  const gradProgress = getGradProgress();
  const latestEntry = entries[0];
  const pendingTasks = tasks.filter(t => !t.completed).slice(0, 3);
  const upcomingExams = events.filter(e => e.type === 'exam').slice(0, 2);

  // Read AI advice with speech synthesis
  const handleSpeakAdvice = () => {
    const text = profile?.summary || `Olá ${name}! Seu desempenho acadêmico em Ciência da Computação está excelente. Continue mantendo sessões de foco imersivo.`;
    voiceAI.speak(text);
  };

  return (
    <div className="home fade-slide-in">
      {/* Voice Assistant Modal */}
      <VoiceAssistantModal isOpen={isVoiceOpen} onClose={() => setIsVoiceOpen(false)} />

      {/* Top Bar Header */}
      <header className="home__header">
        <div className="home__greeting-wrap">
          <Greeting />
        </div>

        <div className="home__header-actions">
          <button
            className="home__voice-trigger hover-lift press-scale"
            onClick={() => setIsVoiceOpen(true)}
            title="Abrir IA por Voz"
          >
            <div className="home__voice-glow" />
            <Mic size={18} className="home__voice-icon" />
            <span>IA por Voz</span>
            <span className="home__voice-badge">Live</span>
          </button>
        </div>
      </header>

      {/* 3D Solar System Centerpiece */}
      <section className="home__centerpiece">
        <Nucleus />
        <ModuleOrbit />

        <div className="home__insight-bar glass-card">
          <InsightWhisper />
          <button className="home__speak-btn" onClick={handleSpeakAdvice} title="Ouvir conselho da IA">
            <Volume2 size={16} />
          </button>
        </div>
      </section>

      {/* Quick Metrics Grid (Fill the screen with live data!) */}
      <section className="home__metrics-grid">
        <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
          <Card variant="glass" className="home__metric-card hover-lift" onClick={() => navigate('/focus')}>
            <div className="home__metric-header">
              <div className="home__metric-icon" style={{ color: 'var(--primary-500)' }}>
                <Clock size={20} />
              </div>
              <span className="home__metric-tag">Hoje</span>
            </div>
            <div className="home__metric-body">
              <span className="home__metric-value">{totalHours.toFixed(1)}h</span>
              <span className="home__metric-label">Estudo nesta semana</span>
            </div>
          </Card>
        </motion.div>

        <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
          <Card variant="glass" className="home__metric-card hover-lift" onClick={() => navigate('/graduation')}>
            <div className="home__metric-header">
              <div className="home__metric-icon" style={{ color: '#F59E0B' }}>
                <Award size={20} />
              </div>
              <span className="home__metric-tag">PUC Minas</span>
            </div>
            <div className="home__metric-body">
              <span className="home__metric-value">{gradProgress.percentage}%</span>
              <span className="home__metric-label">Curso Concluído</span>
            </div>
          </Card>
        </motion.div>

        <motion.div {...fadeUp} transition={{ delay: 0.3 }}>
          <Card variant="glass" className="home__metric-card hover-lift" onClick={() => navigate('/journal')}>
            <div className="home__metric-header">
              <div className="home__metric-icon" style={{ color: '#EC4899' }}>
                <Brain size={20} />
              </div>
              <span className="home__metric-tag">Energia</span>
            </div>
            <div className="home__metric-body">
              <span className="home__metric-value">{latestEntry?.energy ? `${latestEntry.energy}/5` : 'Normal'}</span>
              <span className="home__metric-label">Estado Mental</span>
            </div>
          </Card>
        </motion.div>

        <motion.div {...fadeUp} transition={{ delay: 0.4 }}>
          <Card variant="glass" className="home__metric-card hover-lift" onClick={() => navigate('/radar')}>
            <div className="home__metric-header">
              <div className="home__metric-icon" style={{ color: '#EF4444' }}>
                <AlertCircle size={20} />
              </div>
              <span className="home__metric-tag">Radar</span>
            </div>
            <div className="home__metric-body">
              <span className="home__metric-value">{alerts.length}</span>
              <span className="home__metric-label">Alertas do Sistema</span>
            </div>
          </Card>
        </motion.div>
      </section>

      {/* Executive Activity Row */}
      <section className="home__dashboard-row">
        {/* Left Column: Tasks & Upcoming Exams */}
        <motion.div className="home__dashboard-col" {...fadeUp} transition={{ delay: 0.5 }}>
          <Card variant="glass" padding="large" className="home__widget-card">
            <div className="home__widget-header">
              <div className="home__widget-title-wrap">
                <CheckSquare size={20} className="icon-primary" />
                <h3>Próximos Passos & Provas</h3>
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigate('/planner')}>
                Ver Planner
              </Button>
            </div>

            <div className="home__widget-list">
              {upcomingExams.map(exam => (
                <div key={exam.id} className="home__widget-item exam-item">
                  <AlertCircle size={16} className="text-warning" />
                  <div className="info">
                    <span className="title">{exam.title}</span>
                    <span className="date">{new Date(exam.date).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>
              ))}

              {pendingTasks.map(task => (
                <div key={task.id} className="home__widget-item">
                  <div className="bullet" />
                  <span className="title">{task.title}</span>
                </div>
              ))}

              {upcomingExams.length === 0 && pendingTasks.length === 0 && (
                <p className="home__widget-empty">Nenhum compromisso pendente no momento.</p>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Right Column: AI Proactive Recommendation */}
        <motion.div className="home__dashboard-col" {...fadeUp} transition={{ delay: 0.6 }}>
          <Card variant="glass" padding="large" glow glowColor="139, 92, 246" className="home__widget-card ai-recommendation">
            <div className="home__widget-header">
              <div className="home__widget-title-wrap">
                <Sparkles size={20} className="icon-ai" />
                <h3>Recomendação da IA</h3>
              </div>
              <span className="ai-badge">Proativo</span>
            </div>

            <div className="home__ai-recommendation-body">
              <p className="description">
                {profile?.summary || 'Sua consistência está ótima. Recomendamos uma sessão imersiva de 45 minutos em Algoritmos e Estruturas de Dados para consolidar a retenção.'}
              </p>

              <div className="actions">
                <Button
                  variant="primary"
                  leftIcon={<Play size={18} />}
                  onClick={() => navigate('/focus')}
                  className="press-scale"
                >
                  Iniciar Sessão de Foco
                </Button>
                <Button
                  variant="secondary"
                  leftIcon={<Mic size={18} />}
                  onClick={() => setIsVoiceOpen(true)}
                >
                  Falar com IA
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </section>
    </div>
  );
}
