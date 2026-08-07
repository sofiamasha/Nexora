import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Activity, CheckCircle, Clock, BookOpen, AlertCircle, Brain } from 'lucide-react';
import { useGraduationStore } from '../../stores/graduationStore';
import { Card } from '../../design-system/components/Card/Card';
import { ProgressRing } from '../../design-system/components/ProgressRing/ProgressRing';
import './Graduation.css';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } }
};

export function Graduation() {
  const { curriculum, courseInfo, subjectStatus, setSubjectStatus, getProgress } = useGraduationStore();
  const progress = getProgress();

  const handleStatusToggle = (subjectId, currentStatus) => {
    let nextStatus = 'pending';
    if (currentStatus === 'pending' || !currentStatus) nextStatus = 'in-progress';
    else if (currentStatus === 'in-progress') nextStatus = 'completed';
    else nextStatus = 'pending';
    
    setSubjectStatus(subjectId, nextStatus);
  };

  const aiMessage = useMemo(() => {
    const { percentage, idealSemester, completedCount } = progress;
    if (percentage === 0) return `Olá! Sou seu assistente de graduação. Você está iniciando ${courseInfo.name} na ${courseInfo.university}. Marque as disciplinas que está cursando para acompanharmos seu progresso.`;
    if (percentage < 25) return `Você concluiu ${completedCount} disciplinas. Está construindo a base do curso. Mantenha o foco em algoritmos e matemática.`;
    if (percentage < 50) return `Quase na metade! O ciclo profissionalizante se aproxima. Como está o ritmo?`;
    if (percentage < 75) return `Mais da metade do curso concluído! O mercado já está de olho em você. Hora de começar a pensar no TCC e no estágio.`;
    return `Reta final! Faltam poucos passos para você se tornar Bacharel em Ciência da Computação. O esforço valerá a pena.`;
  }, [progress, courseInfo]);

  return (
    <div className="graduation fade-slide-in">
      <header className="graduation__header">
        <div>
          <h1 className="graduation__title">Minha Graduação</h1>
          <p className="graduation__subtitle">{courseInfo.name} — {courseInfo.university}</p>
        </div>
      </header>

      <div className="graduation__layout">
        
        {/* Left Column: Progress & Insights */}
        <div className="graduation__sidebar">
          <Card variant="glass" padding="standard" glow glowColor="155, 128, 225" className="graduation__progress-card">
            <div className="graduation__progress-ring-wrap">
              <ProgressRing 
                value={progress.percentage} 
                size={120} 
                strokeWidth={8} 
                color="var(--primary-500)"
                glow
              />
              <div className="graduation__progress-text">
                <span className="value">{progress.percentage}%</span>
                <span className="label">Concluído</span>
              </div>
            </div>
            
            <div className="graduation__stats">
              <div className="graduation__stat">
                <span className="label">Período Ideal</span>
                <span className="value">{progress.idealSemester}º Período</span>
              </div>
              <div className="graduation__stat">
                <span className="label">Aprovadas</span>
                <span className="value">{progress.completedCount} / {progress.totalCount}</span>
              </div>
              <div className="graduation__stat">
                <span className="label">Em andamento</span>
                <span className="value">{progress.inProgressCount} disc.</span>
              </div>
            </div>
          </Card>

          <Card variant="glass" padding="compact" className="graduation__ai-card">
            <div className="graduation__ai-header">
              <Brain size={18} className="icon" />
              <span>Análise Acadêmica</span>
            </div>
            <p className="graduation__ai-text">{aiMessage}</p>
          </Card>
        </div>

        {/* Right Column: Curriculum Grid */}
        <div className="graduation__curriculum">
          <motion.div variants={stagger} initial="initial" animate="animate" className="graduation__semesters">
            {curriculum.map((semester) => (
              <motion.div key={semester.semester} variants={fadeUp} className="graduation__semester">
                <div className="graduation__semester-header">
                  <h3 className="graduation__semester-title">{semester.semester}º Período</h3>
                </div>
                <div className="graduation__subjects">
                  {semester.subjects.map((sub) => {
                    const status = subjectStatus[sub.id] || 'pending';
                    return (
                      <div 
                        key={sub.id} 
                        className={`graduation__subject graduation__subject--${status} hover-lift`}
                        onClick={() => handleStatusToggle(sub.id, status)}
                      >
                        <div className="graduation__subject-icon">
                          {status === 'completed' ? <CheckCircle size={18} /> : 
                           status === 'in-progress' ? <Clock size={18} /> : 
                           <BookOpen size={18} />}
                        </div>
                        <div className="graduation__subject-info">
                          <span className="name">{sub.name}</span>
                          <span className="meta">{sub.area} • {sub.credits}h</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </div>
  );
}
