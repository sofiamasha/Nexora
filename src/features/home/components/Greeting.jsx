import { motion } from 'framer-motion';
import { useTimeOfDay } from '../../../hooks/useTimeOfDay';
import { useUserStore } from '../../../stores/userStore';
import { useStudyStore } from '../../../stores/studyStore';
import { getGreeting } from '../../../services/mentorMessages';
import './Greeting.css';

/**
 * Greeting — Saudação contextualizada.
 * Nunca genérica, sempre baseada em dados.
 */
export function Greeting() {
  const { greeting, subPeriod } = useTimeOfDay();
  const name = useUserStore((s) => s.name);
  const streak = useStudyStore((s) => s.getStreak());

  const contextMessage = getGreeting(subPeriod);
  const displayName = name || 'estudante';

  return (
    <motion.div
      className="greeting"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <h1 className="greeting__title">
        {greeting}, <span className="greeting__name">{displayName}</span>
      </h1>
      <p className="greeting__context">{contextMessage}</p>
      {streak >= 2 && (
        <motion.div
          className="greeting__streak"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <span className="greeting__streak-number">{streak}</span>
          <span className="greeting__streak-label">dias de sequência</span>
        </motion.div>
      )}
    </motion.div>
  );
}
