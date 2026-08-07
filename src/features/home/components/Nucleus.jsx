import { useMemo } from 'react';
import { useStudyStore } from '../../../stores/studyStore';
import { useJournalStore } from '../../../stores/journalStore';
import { useUserStore } from '../../../stores/userStore';
import './Nucleus.css';

/**
 * Nucleus — O elemento visual central do Learning OS.
 * Efeito WebGL-like premium usando CSS puro.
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

  // Generate particles based on subjects
  const particles = useMemo(() => {
    const baseColors = [
      'var(--primary-500)', 'var(--secondary-500)', 'var(--accent-500)',
      '#FF7E67', '#A06CD5'
    ];
    
    const colorsToUse = subjects.length > 0 
      ? subjects.map(s => s.color || baseColors[0]) 
      : baseColors;

    return colorsToUse.slice(0, 5).map((color, i) => ({
      id: i,
      color,
      delay: `${-(i * 2.5)}s`,
      orbitSize: `${160 + (i * 20)}px`,
      speed: `${15 + (i * 3)}s`
    }));
  }, [subjects]);

  return (
    <div className={`nucleus nucleus--${state}`}>
      {/* Ambiente Glow */}
      <div className="nucleus__ambient-glow" />
      
      {/* Núcleo de Cristal (Glassmorphism sphere) */}
      <div className="nucleus__crystal">
        <div className="nucleus__crystal-highlight" />
        <div className="nucleus__crystal-core" />
      </div>

      {/* Anéis Orbitais 3D */}
      <div className="nucleus__orbit-ring nucleus__orbit-ring--1" />
      <div className="nucleus__orbit-ring nucleus__orbit-ring--2" />
      <div className="nucleus__orbit-ring nucleus__orbit-ring--3" />

      {/* Partículas flutuantes em órbita */}
      <div className="nucleus__particles-container">
        {particles.map(p => (
          <div 
            key={p.id}
            className="nucleus__particle-orbit"
            style={{ 
              '--orbit-size': p.orbitSize,
              '--orbit-speed': p.speed,
              animationDelay: p.delay
            }}
          >
            <div 
              className="nucleus__particle" 
              style={{ background: p.color, boxShadow: `0 0 12px ${p.color}` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
