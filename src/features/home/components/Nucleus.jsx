import { useMemo } from 'react';
import { useStudyStore } from '../../../stores/studyStore';
import { useJournalStore } from '../../../stores/journalStore';
import { useUserStore } from '../../../stores/userStore';
import './Nucleus.css';

/**
 * Nucleus — O elemento visual central do Learning OS.
 * Uma esfera translúcida com profundidade 3D que "respira"
 * e reflete o estado do estudante.
 *
 * Estados:
 * - balanced: tudo em dia (lavanda/índigo)
 * - attention: atenção necessária (âmbar)
 * - resting: descanso detectado (índigo profundo, pulso mais lento)
 */
export function Nucleus() {
  const sessions = useStudyStore((s) => s.sessions);
  const entries = useJournalStore((s) => s.entries);
  const subjects = useUserStore((s) => s.subjects);

  const state = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const todaySessions = sessions.filter(s => s.startedAt?.startsWith(todayStr));
    const todayEntry = entries.find(e => e.date === todayStr);

    if (todayEntry && todayEntry.energy <= 2) return 'resting';

    const hour = new Date().getHours();
    if (todaySessions.length === 0 && hour > 14) return 'attention';

    return 'balanced';
  }, [sessions, entries]);

  // Generate orbital particles from user's registered subjects
  const particles = useMemo(() => {
    const moduleColors = [
      'var(--module-strategy)',
      'var(--module-journal)',
      'var(--module-focus)',
      'var(--module-learning)',
    ];

    const subjectColors = subjects.length > 0
      ? subjects.slice(0, 5).map((s) => s.color || moduleColors[0])
      : moduleColors;

    return subjectColors.map((color, i) => ({
      id: i,
      color,
      speed: `${20 + i * 5}s`,
      orbit: `${75 + i * 18}px`,
      delay: `${-i * 3.5}s`,
    }));
  }, [subjects]);

  return (
    <div
      className={`nucleus nucleus--${state}`}
      role="img"
      aria-label={`Estado de aprendizagem: ${
        state === 'balanced' ? 'tudo em dia' :
        state === 'attention' ? 'atenção necessária' :
        'em descanso'
      }`}
    >
      {/* Ambient glow layers */}
      <div className="nucleus__glow-outer" aria-hidden="true" />
      <div className="nucleus__glow" aria-hidden="true" />

      {/* Orbital rings */}
      <div className="nucleus__ring" aria-hidden="true" />
      <div className="nucleus__ring nucleus__ring--secondary" aria-hidden="true" />
      <div className="nucleus__ring nucleus__ring--tertiary" aria-hidden="true" />

      {/* Orbital particles — represent active subjects */}
      {particles.map(p => (
        <div
          key={p.id}
          className="nucleus__particle"
          aria-hidden="true"
          style={{
            background: p.color,
            '--particle-speed': p.speed,
            '--particle-orbit': p.orbit,
            animationDelay: p.delay,
          }}
        />
      ))}

      {/* Core sphere */}
      <div className="nucleus__core" aria-hidden="true" />
    </div>
  );
}
