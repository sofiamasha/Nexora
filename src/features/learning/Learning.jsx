import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, GraduationCap, Clock, Trash2, X } from 'lucide-react';
import { useUserStore } from '../../stores/userStore';
import { useStudyStore } from '../../stores/studyStore';
import { Button } from '../../design-system/components/Button/Button';
import { Input } from '../../design-system/components/Input/Input';
import { ProgressRing } from '../../design-system/components/ProgressRing/ProgressRing';
import './Learning.css';

const subjectColors = [
  'hsl(250, 60%, 65%)', 'hsl(200, 55%, 55%)', 'hsl(155, 45%, 50%)',
  'hsl(35, 80%, 55%)', 'hsl(350, 55%, 55%)', 'hsl(280, 50%, 58%)',
  'hsl(180, 45%, 48%)', 'hsl(315, 45%, 52%)', 'hsl(25, 70%, 52%)',
  'hsl(120, 35%, 45%)',
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * Learning — Centro de Aprendizagem.
 * Matérias, nível de domínio, tempo estudado, próximas provas.
 */
export function Learning() {
  const subjects = useUserStore((s) => s.subjects);
  const addSubject = useUserStore((s) => s.addSubject);
  const removeSubject = useUserStore((s) => s.removeSubject);
  const hoursThisWeek = useStudyStore((s) => s.getTotalHoursThisWeek());
  const streak = useStudyStore((s) => s.getStreak());

  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState(subjectColors[0]);

  const handleAdd = useCallback(() => {
    if (!newName.trim()) return;

    addSubject({
      name: newName.trim(),
      color: newColor,
    });

    setNewName('');
    setNewColor(subjectColors[Math.floor(Math.random() * subjectColors.length)]);
    setShowModal(false);
  }, [newName, newColor, addSubject]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') handleAdd();
    if (e.key === 'Escape') setShowModal(false);
  }, [handleAdd]);

  return (
    <div className="learning">
      <header className="learning__header">
        <div className="learning__header-info">
          <h1 className="learning__title">Aprendizagem</h1>
          <p className="learning__subtitle">
            Suas matérias, seu progresso, sua evolução.
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus size={16} />}
          onClick={() => setShowModal(true)}
        >
          Nova matéria
        </Button>
      </header>

      {/* Stats */}
      <div className="learning__stats">
        <div className="learning__stat">
          <span className="learning__stat-value">{subjects.length}</span>
          <span className="learning__stat-label">Matérias ativas</span>
        </div>
        <div className="learning__stat">
          <span className="learning__stat-value">{hoursThisWeek.toFixed(1)}h</span>
          <span className="learning__stat-label">Estudado esta semana</span>
        </div>
        <div className="learning__stat">
          <span className="learning__stat-value">{streak}</span>
          <span className="learning__stat-label">Dias de sequência</span>
        </div>
      </div>

      {/* Subjects Grid */}
      {subjects.length > 0 ? (
        <>
          <span className="learning__grid-label">Suas matérias</span>
          <motion.div
            className="learning__grid"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            {subjects.map((subject) => (
              <motion.div
                key={subject.id}
                className="learning__subject-card"
                variants={fadeUp}
              >
                <ProgressRing
                  value={subject.mastery || 0}
                  size={52}
                  strokeWidth={4}
                  color={subject.color || 'var(--primary-500)'}
                  sizeVariant="sm"
                  glow
                />
                <div className="learning__subject-info">
                  <span className="learning__subject-name">{subject.name}</span>
                  <div className="learning__subject-meta">
                    <span><Clock size={11} /> {(subject.totalHours || 0).toFixed(1)}h</span>
                    <span>{subject.mastery || 0}% domínio</span>
                  </div>
                </div>
                <div className="learning__subject-actions">
                  <Button
                    variant="ghost"
                    icon
                    size="sm"
                    onClick={() => removeSubject(subject.id)}
                    aria-label={`Remover ${subject.name}`}
                  >
                    <Trash2 size={14} strokeWidth={1.8} />
                  </Button>
                </div>
              </motion.div>
            ))}

            {/* Add card */}
            <motion.button
              className="learning__add-card"
              variants={fadeUp}
              onClick={() => setShowModal(true)}
            >
              <Plus size={20} className="learning__add-icon" />
              <span className="learning__add-text">Adicionar matéria</span>
            </motion.button>
          </motion.div>
        </>
      ) : (
        <div className="learning__empty">
          <GraduationCap size={48} strokeWidth={1} className="learning__empty-icon" />
          <p className="learning__empty-text">
            Comece adicionando suas matérias. O sistema vai acompanhar seu progresso e adaptar seus estudos.
          </p>
          <Button
            variant="primary"
            leftIcon={<Plus size={16} />}
            onClick={() => setShowModal(true)}
          >
            Adicionar primeira matéria
          </Button>
        </div>
      )}

      {/* Add Subject Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="learning__modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}
          >
            <motion.div
              className="learning__modal"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-label="Adicionar matéria"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 className="learning__modal-title">Nova matéria</h2>
                <Button variant="ghost" icon size="sm" onClick={() => setShowModal(false)}>
                  <X size={18} />
                </Button>
              </div>

              <div className="learning__modal-form">
                <Input
                  label="Nome da matéria"
                  placeholder="Ex: Cálculo II, Biologia, Direito Civil..."
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoFocus
                />

                <div>
                  <span className="learning__grid-label" style={{ marginBottom: 'var(--space-3)', display: 'block' }}>
                    Cor
                  </span>
                  <div className="learning__color-picker">
                    {subjectColors.map((color) => (
                      <button
                        key={color}
                        className={`learning__color-swatch ${newColor === color ? 'learning__color-swatch--selected' : ''}`}
                        style={{ background: color }}
                        onClick={() => setNewColor(color)}
                        aria-label={`Cor ${color}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="learning__modal-actions">
                  <Button variant="secondary" onClick={() => setShowModal(false)}>
                    Cancelar
                  </Button>
                  <Button variant="primary" onClick={handleAdd} disabled={!newName.trim()}>
                    Adicionar
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
