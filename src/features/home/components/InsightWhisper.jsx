import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStudyStore } from '../../../stores/studyStore';
import { useJournalStore } from '../../../stores/journalStore';
import { getMessage } from '../../../services/mentorMessages';
import './InsightWhisper.css';

/**
 * InsightWhisper — Insight sutil que aparece abaixo do Nucleus.
 * Baseado em dados reais. Muda a cada visita.
 */
export function InsightWhisper() {
  const [visible, setVisible] = useState(false);
  const streak = useStudyStore((s) => s.getStreak());
  const avgEnergy = useJournalStore((s) => s.getAverageEnergy(7));
  const avgSleep = useJournalStore((s) => s.getAverageSleep(7));

  const insight = useMemo(() => {
    // Priority: streak > low energy > sleep insight > general
    if (streak >= 3) {
      return getMessage('streak').replace(/^/, `${streak} `);
    }
    if (avgEnergy !== null && avgEnergy < 3) {
      return getMessage('lowEnergy');
    }
    if (avgSleep !== null && avgSleep < 6) {
      return getMessage('insight', { hours: '7' });
    }
    return getMessage('procrastination');
  }, [streak, avgEnergy, avgSleep]);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.p
          className="insight-whisper"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {insight}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
