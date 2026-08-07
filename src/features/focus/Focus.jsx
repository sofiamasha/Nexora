import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Square, X, Brain, Edit3, Target, ChevronLeft, Clock, Calendar, BookOpen, BarChart2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFocusStore } from '../../stores/focusStore';
import { useStudyStore } from '../../stores/studyStore';
import { useUserStore } from '../../stores/userStore';
import { useAiStore } from '../../stores/aiStore';
import { getMessage } from '../../services/mentorMessages';
import { Button } from '../../design-system/components/Button/Button';
import { Input } from '../../design-system/components/Input/Input';
import './Focus.css';

const pauseReasons = [
  'Precisei de uma pausa',
  'Distração externa (celular, etc)',
  'Fadiga mental',
  'Interrupção de outra pessoa',
  'Fui buscar água/café',
  'Outro motivo',
];

function formatTime(seconds) {
  const sec = Math.max(0, Math.floor(seconds || 0));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  return `${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
}

function formatShortTime(seconds) {
  const sec = Math.max(0, Math.floor(seconds || 0));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m} min`;
}

/**
 * Focus / Sessão de Estudos.
 * Contabilização em tempo real de:
 * 1. Tempo da sessão atual
 * 2. Tempo total do dia
 * 3. Tempo total da semana
 * 4. Tempo total da disciplina
 */
export function Focus() {
  const navigate = useNavigate();
  const subjects = useUserStore((s) => s.subjects);
  const { addSession, getTotalSecondsToday, getTotalSecondsThisWeek, getTotalSecondsForSubject } = useStudyStore();
  const { runAnalysis } = useAiStore();

  const {
    isActive, currentSubjectId, goal, notes, elapsed, isPaused,
    pomodoroEnabled, pomodoroDuration,
    startSession, setGoal, setNotes, tick, pause, resume, endSession,
  } = useFocusStore();

  const [selectedSubject, setSelectedSubject] = useState(null);
  const [initialGoal, setInitialGoal] = useState('');
  const [showPauseDialog, setShowPauseDialog] = useState(false);
  const [sessionResult, setSessionResult] = useState(null);
  const [showNotes, setShowNotes] = useState(false);
  const tickRef = useRef(null);

  // Set default subject if none selected
  useEffect(() => {
    if (!selectedSubject && subjects.length > 0) {
      setSelectedSubject(subjects[0]);
    }
  }, [subjects, selectedSubject]);

  // Timer tick
  useEffect(() => {
    if (isActive && !isPaused) {
      tickRef.current = setInterval(tick, 1000);
      return () => clearInterval(tickRef.current);
    }
    return () => { if (tickRef.current) clearInterval(tickRef.current); };
  }, [isActive, isPaused, tick]);

  const handleStart = useCallback(() => {
    const subId = selectedSubject?.id || (subjects[0] ? subjects[0].id : 'general');
    startSession(subId, initialGoal);
    setSessionResult(null);
  }, [selectedSubject, initialGoal, subjects, startSession]);

  const handlePause = useCallback(() => {
    pause();
    setShowPauseDialog(true);
  }, [pause]);

  const handleResume = useCallback((reason) => {
    resume(reason);
    setShowPauseDialog(false);
  }, [resume]);

  const handleEnd = useCallback(() => {
    const result = endSession();
    addSession(result);
    setSessionResult(result);

    // Integrar com a IA para atualizar análises e recomendações
    setTimeout(() => {
      runAnalysis();
    }, 400);
  }, [endSession, addSession, runAnalysis]);

  const activeSubjectId = currentSubjectId || selectedSubject?.id;
  const currentSubject = subjects.find(s => s.id === activeSubjectId) || selectedSubject || { name: 'Geral', color: 'var(--primary-500)' };

  // Calculate live cumulative metrics
  const todayBase = getTotalSecondsToday();
  const weekBase = getTotalSecondsThisWeek();
  const subjectBase = getTotalSecondsForSubject(activeSubjectId);

  const liveTodayTime = todayBase + (isActive ? elapsed : 0);
  const liveWeekTime = weekBase + (isActive ? elapsed : 0);
  const liveSubjectTime = subjectBase + (isActive ? elapsed : 0);

  // Timer ring progress
  const targetDuration = pomodoroEnabled ? pomodoroDuration : 3600;
  const progress = Math.min(elapsed / targetDuration, 1);
  const ringRadius = 160;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - progress * ringCircumference;

  // 1. SESSION SUMMARY VIEW
  if (sessionResult) {
    return (
      <div className="focus-mode">
        <motion.div 
          className="focus-summary glass-card fade-slide-in"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <div className="focus-summary__icon-wrapper">
            <Target size={32} className="focus-summary__icon" />
          </div>
          <h2 className="focus-summary__title">Sessão de Estudos Concluída</h2>
          <p className="focus-summary__subtitle">
            {currentSubject?.name || 'Estudo geral'}
          </p>

          <div className="focus-summary__stats">
            <div className="focus-summary__stat">
              <span className="focus-summary__stat-value">{formatTime(sessionResult.duration)}</span>
              <span className="focus-summary__stat-label">Sessão Atual</span>
            </div>
            <div className="focus-summary__stat">
              <span className="focus-summary__stat-value">{formatShortTime(liveTodayTime)}</span>
              <span className="focus-summary__stat-label">Total do Dia</span>
            </div>
            <div className="focus-summary__stat">
              <span className="focus-summary__stat-value">{formatShortTime(liveWeekTime)}</span>
              <span className="focus-summary__stat-label">Total da Semana</span>
            </div>
            <div className="focus-summary__stat">
              <span className="focus-summary__stat-value">{formatShortTime(liveSubjectTime)}</span>
              <span className="focus-summary__stat-label">Total na Disciplina</span>
            </div>
          </div>

          <div className="focus-summary__ai-message">
            <Brain size={18} />
            <p>{getMessage('achievement')}</p>
          </div>

          <div className="focus-summary__actions">
            <Button variant="ghost" onClick={() => navigate('/')}>
              Voltar à Home
            </Button>
            <Button variant="primary" onClick={() => setSessionResult(null)}>
              Nova Sessão
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  // 2. ACTIVE SESSION VIEW
  if (isActive) {
    return (
      <div className={`focus-mode focus-mode--active ${isPaused ? 'focus-mode--paused' : ''}`}>
        
        {/* Top Bar */}
        <header className="focus-mode__header">
          <Button variant="ghost" size="sm" leftIcon={<ChevronLeft size={16} />} onClick={handleEnd} className="focus-mode__exit">
            Finalizar Sessão
          </Button>
          <div className="focus-mode__subject">
            {currentSubject && (
              <>
                <span className="focus-mode__dot" style={{ background: currentSubject.color }} />
                {currentSubject.name}
              </>
            )}
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            icon 
            onClick={() => setShowNotes(!showNotes)}
            className={`focus-mode__notes-toggle ${showNotes ? 'focus-mode__notes-toggle--active' : ''}`}
            aria-label="Anotações"
          >
            <Edit3 size={18} />
          </Button>
        </header>

        {/* Live Metrics Toolbar */}
        <div className="focus-live-stats">
          <div className="focus-live-stat">
            <Clock size={16} className="icon-blue" />
            <div className="info">
              <span className="label">Hoje</span>
              <span className="value">{formatShortTime(liveTodayTime)}</span>
            </div>
          </div>
          <div className="focus-live-stat">
            <Calendar size={16} className="icon-green" />
            <div className="info">
              <span className="label">Semana</span>
              <span className="value">{formatShortTime(liveWeekTime)}</span>
            </div>
          </div>
          <div className="focus-live-stat">
            <BookOpen size={16} className="icon-purple" />
            <div className="info">
              <span className="label">Na Disciplina</span>
              <span className="value">{formatShortTime(liveSubjectTime)}</span>
            </div>
          </div>
        </div>

        {/* Central Timer */}
        <main className="focus-mode__main">
          <div className="focus-timer">
            <svg className="focus-timer__svg" viewBox="0 0 360 360">
              <circle
                className="focus-timer__bg"
                cx="180" cy="180" r={ringRadius}
                strokeWidth="4"
              />
              <circle
                className="focus-timer__fill"
                cx="180" cy="180" r={ringRadius}
                strokeWidth="4"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                style={{ stroke: currentSubject?.color || 'var(--primary-500)' }}
              />
            </svg>
            <div className="focus-timer__display">
              <span className="focus-timer__time">{formatTime(elapsed)}</span>
              <span className="focus-timer__status">
                {isPaused ? 'Em pausa' : 'Sessão Ativa'}
              </span>
            </div>
            
            <div className="focus-timer__glow" style={{ background: currentSubject?.color || 'var(--primary-500)' }} />
          </div>

          <div className="focus-controls">
            {isPaused ? (
              <Button variant="primary" size="lg" leftIcon={<Play size={20} />} onClick={() => handleResume(null)} className="press-scale">
                Continuar
              </Button>
            ) : (
              <Button variant="secondary" size="lg" leftIcon={<Pause size={20} />} onClick={handlePause} className="press-scale">
                Pausar
              </Button>
            )}
            <Button variant="ghost" size="lg" leftIcon={<Square size={18} />} onClick={handleEnd} className="press-scale">
              Finalizar
            </Button>
          </div>

          {goal && (
            <div className="focus-goal">
              <Target size={14} />
              <span>{goal}</span>
            </div>
          )}
        </main>

        {/* Notes Panel */}
        <AnimatePresence>
          {showNotes && (
            <motion.aside 
              className="focus-notes"
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <h3 className="focus-notes__title">Anotações da Sessão</h3>
              <textarea
                className="focus-notes__textarea"
                placeholder="Anote ideias, dúvidas ou resumos rápidos aqui..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Pause Dialog */}
        <AnimatePresence>
          {showPauseDialog && (
            <motion.div
              className="focus-pause-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="focus-pause-dialog glass-card"
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
              >
                <div className="focus-pause__ai">
                  <Brain size={24} className="focus-pause__ai-icon" />
                  <h3 className="focus-pause__title">Sessão em Pausa</h3>
                  <p className="focus-pause__subtitle">O que causou essa interrupção?</p>
                </div>
                
                <div className="focus-pause__reasons">
                  {pauseReasons.map((reason) => (
                    <button
                      key={reason}
                      className="focus-pause__reason-btn"
                      onClick={() => handleResume(reason)}
                    >
                      {reason}
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // 3. SETUP VIEW — SESSÃO DE ESTUDOS
  return (
    <div className="focus-setup fade-slide-in">
      <Button variant="ghost" size="sm" leftIcon={<ChevronLeft size={16} />} onClick={() => navigate('/')} className="focus-setup__back">
        Voltar para Home
      </Button>

      <div className="focus-setup__content">
        <div className="focus-setup__header">
          <div className="focus-setup__badge">
            <BarChart2 size={16} />
            <span>Contabilização Inteligente</span>
          </div>
          <h1 className="focus-setup__title">Sessão de Estudos</h1>
          <p className="focus-setup__subtitle">
            Monitore seu tempo de estudo por dia, semana e disciplina.
          </p>
        </div>

        {/* Realtime Stats Bar before session start */}
        <div className="focus-setup__stats-overview glass-card">
          <div className="stat-box">
            <span className="label">Estudado Hoje</span>
            <span className="value">{formatShortTime(todayBase)}</span>
          </div>
          <div className="stat-box">
            <span className="label">Esta Semana</span>
            <span className="value">{formatShortTime(weekBase)}</span>
          </div>
          <div className="stat-box">
            <span className="label">Na Disciplina</span>
            <span className="value">{formatShortTime(subjectBase)}</span>
          </div>
        </div>

        <div className="focus-setup__form glass-card">
          {subjects.length > 0 && (
            <div className="focus-setup__field">
              <label className="focus-setup__label">Selecione a disciplina</label>
              <div className="focus-setup__subjects">
                {subjects.map((subject) => (
                  <button
                    key={subject.id}
                    className={`focus-setup__subject-btn ${selectedSubject?.id === subject.id ? 'active' : ''}`}
                    onClick={() => setSelectedSubject(subject)}
                    style={{ '--subject-color': subject.color || 'var(--primary-500)' }}
                  >
                    <span className="dot" />
                    {subject.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="focus-setup__field">
            <label className="focus-setup__label">Qual é o objetivo desta sessão?</label>
            <Input
              placeholder="Ex: Resolver lista de exercícios, Revisar capítulo 3..."
              value={initialGoal}
              onChange={(e) => setInitialGoal(e.target.value)}
            />
          </div>

          <Button
            variant="primary"
            size="lg"
            className="focus-setup__start-btn press-scale"
            leftIcon={<Play size={20} />}
            onClick={handleStart}
          >
            Iniciar Sessão de Estudos
          </Button>
        </div>
      </div>
    </div>
  );
}
