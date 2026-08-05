import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Zap, TrendingUp, Check, Sparkles } from 'lucide-react';
import { useJournalStore } from '../../stores/journalStore';
import { Button } from '../../design-system/components/Button/Button';
import './Journal.css';

const moods = [
  { value: 1, label: 'Difícil', gradient: 'linear-gradient(135deg, hsl(260, 30%, 40%), hsl(280, 25%, 30%))' },
  { value: 2, label: 'Cansado', gradient: 'linear-gradient(135deg, hsl(250, 35%, 50%), hsl(230, 30%, 42%))' },
  { value: 3, label: 'Neutro', gradient: 'linear-gradient(135deg, hsl(240, 35%, 58%), hsl(220, 40%, 50%))' },
  { value: 4, label: 'Bem', gradient: 'linear-gradient(135deg, hsl(200, 55%, 55%), hsl(170, 45%, 48%))' },
  { value: 5, label: 'Ótimo', gradient: 'linear-gradient(135deg, hsl(155, 50%, 52%), hsl(130, 45%, 45%))' },
];

/**
 * Journal — Diário Inteligente.
 * Registra humor, energia, sono, motivação e observações.
 */
export function Journal() {
  const addEntry = useJournalStore((s) => s.addEntry);
  const getTodayEntry = useJournalStore((s) => s.getTodayEntry);
  const avgSleep = useJournalStore((s) => s.getAverageSleep(7));
  const avgEnergy = useJournalStore((s) => s.getAverageEnergy(7));

  const existingEntry = getTodayEntry();

  const [mood, setMood] = useState(existingEntry?.mood || 0);
  const [energy, setEnergy] = useState(existingEntry?.energy || 3);
  const [sleepHours, setSleepHours] = useState(existingEntry?.sleepHours || 7);
  const [motivation, setMotivation] = useState(existingEntry?.motivation || 3);
  const [notes, setNotes] = useState(existingEntry?.notes || '');
  const [saved, setSaved] = useState(!!existingEntry);

  const today = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const handleSave = useCallback(() => {
    if (mood === 0) return;

    addEntry({
      mood,
      energy,
      sleepHours,
      motivation,
      notes,
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }, [mood, energy, sleepHours, motivation, notes, addEntry]);

  // Build insight message from data
  const insight = (() => {
    if (avgSleep !== null && avgSleep < 6.5) {
      return `Sua média de sono nos últimos 7 dias é de ${avgSleep.toFixed(1)}h. Dormir menos de 7h pode reduzir significativamente sua capacidade de reter informações.`;
    }
    if (avgEnergy !== null && avgEnergy < 2.5) {
      return 'Sua energia tem estado consistentemente baixa. Considere revisar seus horários de sono e alimentação — isso impacta diretamente sua capacidade de foco.';
    }
    if (avgEnergy !== null && avgEnergy >= 4) {
      return 'Sua energia está excelente! Esse é um ótimo momento para atacar conteúdos mais desafiadores.';
    }
    return null;
  })();

  return (
    <div className="journal">
      <header className="journal__header">
        <h1 className="journal__title">Diário</h1>
        <p className="journal__subtitle">Como você está hoje?</p>
        <p className="journal__date">{today}</p>
      </header>

      {/* Mood Selector */}
      <section className="journal__section">
        <h2 className="journal__section-label">Humor</h2>
        <div className="journal__mood-grid" role="radiogroup" aria-label="Selecione seu humor">
          {moods.map((m) => (
            <button
              key={m.value}
              className={`journal__mood-option ${mood === m.value ? 'journal__mood-option--selected' : ''}`}
              onClick={() => setMood(m.value)}
              role="radio"
              aria-checked={mood === m.value}
              aria-label={m.label}
            >
              <div
                className="journal__mood-orb"
                style={{ background: m.gradient }}
              />
              <span className="journal__mood-label">{m.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Energy, Sleep, Motivation Sliders */}
      <section className="journal__section">
        <h2 className="journal__section-label">Estado</h2>
        <div className="journal__slider-group">
          <div className="journal__slider">
            <div className="journal__slider-header">
              <span className="journal__slider-label">
                <Zap size={14} strokeWidth={2} /> Energia
              </span>
              <span className="journal__slider-value">{energy}/5</span>
            </div>
            <input
              type="range"
              className="journal__range"
              min="1"
              max="5"
              step="1"
              value={energy}
              onChange={(e) => setEnergy(Number(e.target.value))}
              aria-label="Nível de energia"
            />
          </div>

          <div className="journal__slider">
            <div className="journal__slider-header">
              <span className="journal__slider-label">
                <Moon size={14} strokeWidth={2} /> Sono
              </span>
              <span className="journal__slider-value">{sleepHours}h</span>
            </div>
            <input
              type="range"
              className="journal__range"
              min="3"
              max="12"
              step="0.5"
              value={sleepHours}
              onChange={(e) => setSleepHours(Number(e.target.value))}
              aria-label="Horas de sono"
            />
          </div>

          <div className="journal__slider">
            <div className="journal__slider-header">
              <span className="journal__slider-label">
                <TrendingUp size={14} strokeWidth={2} /> Motivação
              </span>
              <span className="journal__slider-value">{motivation}/5</span>
            </div>
            <input
              type="range"
              className="journal__range"
              min="1"
              max="5"
              step="1"
              value={motivation}
              onChange={(e) => setMotivation(Number(e.target.value))}
              aria-label="Nível de motivação"
            />
          </div>
        </div>
      </section>

      {/* Notes */}
      <section className="journal__section">
        <h2 className="journal__section-label">Observações</h2>
        <textarea
          className="journal__notes-area"
          placeholder="Como foi o dia? Alguma observação sobre seus estudos, sua rotina, ou como você está se sentindo..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          aria-label="Observações do dia"
        />
      </section>

      {/* Actions */}
      <div className="journal__actions">
        <AnimatePresence mode="wait">
          {saved ? (
            <motion.div
              key="saved"
              className="journal__saved"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <Check size={14} /> Salvo
            </motion.div>
          ) : (
            <motion.div key="save" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Button
                variant="primary"
                onClick={handleSave}
                disabled={mood === 0}
                leftIcon={<Check size={16} />}
              >
                Registrar dia
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pattern Insight */}
      {insight && (
        <motion.div
          className="journal__insight"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <Sparkles size={16} strokeWidth={1.8} className="journal__insight-icon" />
          <p className="journal__insight-text">{insight}</p>
        </motion.div>
      )}
    </div>
  );
}
