import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Square, X, ArrowLeft } from 'lucide-react';
import { useFocusStore } from '../../stores/focusStore';
import { useStudyStore } from '../../stores/studyStore';
import { useUserStore } from '../../stores/userStore';
import { getMessage } from '../../services/mentorMessages';
import { Button } from '../../design-system/components/Button/Button';
import './Focus.css';

const pauseReasons = [
  'Precisei de uma pausa',
  'Distração externa',
  'Cansaço mental',
  'Precisei sair do lugar',
  'Outro motivo',
];

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Focus — Sessão de Estudo imersiva.
 * Transforma toda a interface em um ambiente de foco.
 */
export function Focus() {
  const subjects = useUserStore((s) => s.subjects);
  const addSession = useStudyStore((s) => s.addSession);
  const {
    isActive, currentSubjectId, elapsed, isPaused,
    pomodoroEnabled, pomodoroDuration, pomodorosCompleted,
    startSession, tick, pause, resume, endSession,
  } = useFocusStore();

  const [selectedSubject, setSelectedSubject] = useState(null);
  const [showPauseDialog, setShowPauseDialog] = useState(false);
  const [sessionResult, setSessionResult] = useState(null);
  const tickRef = useRef(null);

  // Timer tick
  useEffect(() => {
    if (isActive && !isPaused) {
      tickRef.current = setInterval(tick, 1000);
      return () => clearInterval(tickRef.current);
    }
    return () => { if (tickRef.current) clearInterval(tickRef.current); };
  }, [isActive, isPaused, tick]);

  const handleStart = useCallback(() => {
    if (!selectedSubject && subjects.length > 0) return;
    startSession(selectedSubject?.id || 'general');
    setSessionResult(null);
  }, [selectedSubject, subjects, startSession]);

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
  }, [endSession, addSession]);

  const currentSubject = subjects.find(s => s.id === currentSubjectId);

  // Timer ring progress
  const targetDuration = pomodoroEnabled ? pomodoroDuration : 3600;
  const progress = Math.min(elapsed / targetDuration, 1);
  const ringRadius = 115;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - progress * ringCircumference;

  // Session Summary view
  if (sessionResult) {
    return (
      <div className="focus">
        <div className="focus__summary">
          <h2 className="focus__summary-title">Sessão finalizada</h2>
          <div className="focus__summary-stats">
            <div className="focus__summary-stat">
              <span className="focus__summary-stat-value">{formatTime(sessionResult.duration)}</span>
              <span className="focus__summary-stat-label">Tempo total</span>
            </div>
            <div className="focus__summary-stat">
              <span className="focus__summary-stat-value">{sessionResult.focusScore}%</span>
              <span className="focus__summary-stat-label">Foco</span>
            </div>
            <div className="focus__summary-stat">
              <span className="focus__summary-stat-value">{sessionResult.pauseCount}</span>
              <span className="focus__summary-stat-label">Pausas</span>
            </div>
          </div>
          <p className="focus__summary-message">
            {getMessage('achievement')}
          </p>
          <Button variant="primary" onClick={() => setSessionResult(null)}>
            Nova sessão
          </Button>
        </div>
      </div>
    );
  }

  // Active session view
  if (isActive) {
    return (
      <div className="focus focus--active">
        <div className="focus__exit-btn">
          <Button variant="ghost" icon onClick={handleEnd}>
            <X size={20} strokeWidth={1.8} />
          </Button>
        </div>

        <div className="focus__timer-section">
          {currentSubject && (
            <motion.span
              className="focus__subject-name"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {currentSubject.name}
            </motion.span>
          )}

          <div className="focus__timer-ring-container">
            <svg className="focus__timer-svg" width="260" height="260" viewBox="0 0 260 260">
              <circle
                className="focus__timer-bg"
                cx="130" cy="130" r={ringRadius}
                strokeWidth="4"
              />
              <circle
                className="focus__timer-fill"
                cx="130" cy="130" r={ringRadius}
                strokeWidth="4"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
              />
            </svg>
            <div className="focus__timer-display">
              <span className="focus__timer-time">{formatTime(elapsed)}</span>
              <span className="focus__timer-label">
                {isPaused ? 'pausado' : 'em foco'}
              </span>
            </div>
          </div>

          {pomodoroEnabled && (
            <div className="focus__pomodoros">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`focus__pomodoro-dot ${i < pomodorosCompleted ? 'focus__pomodoro-dot--completed' : ''}`}
                />
              ))}
            </div>
          )}

          <div className="focus__controls">
            {isPaused ? (
              <Button variant="primary" leftIcon={<Play size={18} />} onClick={() => handleResume(null)}>
                Continuar
              </Button>
            ) : (
              <Button variant="secondary" leftIcon={<Pause size={18} />} onClick={handlePause}>
                Pausar
              </Button>
            )}
            <Button variant="ghost" leftIcon={<Square size={18} />} onClick={handleEnd}>
              Finalizar
            </Button>
          </div>
        </div>

        {/* Pause Dialog */}
        <AnimatePresence>
          {showPauseDialog && (
            <motion.div
              className="focus__pause-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="focus__pause-dialog"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="focus__pause-title">Tudo bem, sem pressa.</h3>
                <p className="focus__pause-subtitle">O que aconteceu?</p>
                <div className="focus__pause-reasons">
                  {pauseReasons.map((reason) => (
                    <button
                      key={reason}
                      className="focus__pause-reason"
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

  // Setup view — Choose subject
  return (
    <div className="focus">
      <div className="focus__setup">
        <div>
          <h1 className="focus__setup-title">Sessão de Foco</h1>
          <p className="focus__setup-subtitle">
            {subjects.length > 0
              ? 'Escolha a matéria e entre no modo foco.'
              : 'Inicie uma sessão de estudo com foco total.'}
          </p>
        </div>

        {subjects.length > 0 && (
          <div className="focus__subjects">
            {subjects.map((subject) => (
              <button
                key={subject.id}
                className={`focus__subject-btn ${selectedSubject?.id === subject.id ? 'focus__subject-btn--selected' : ''}`}
                onClick={() => setSelectedSubject(subject)}
              >
                <span
                  className="focus__subject-dot"
                  style={{ background: subject.color || 'var(--primary-500)' }}
                />
                {subject.name}
              </button>
            ))}
          </div>
        )}

        <Button
          variant="primary"
          size="lg"
          leftIcon={<Play size={20} />}
          onClick={handleStart}
          disabled={subjects.length > 0 && !selectedSubject}
        >
          Iniciar sessão
        </Button>

        {subjects.length > 0 && !selectedSubject && (
          <p className="focus__quick-start">Selecione uma matéria para começar</p>
        )}
      </div>
    </div>
  );
}
