import { motion } from 'framer-motion';
import { User as UserIcon, Calendar, Clock, Award, Brain, TrendingUp } from 'lucide-react';
import { useUserStore } from '../../stores/userStore';
import { useStudyStore } from '../../stores/studyStore';
import { useAiStore } from '../../stores/aiStore';
import { Card } from '../../design-system/components/Card/Card';
import './Profile.css';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

export function Profile() {
  const { name = 'Sofia', subjects } = useUserStore();
  const { getTotalHoursThisWeek, getStreak } = useStudyStore();
  const { profile } = useAiStore();

  const totalHours = getTotalHoursThisWeek();
  const streak = getStreak();

  return (
    <div className="profile fade-slide-in">
      
      {/* Header / Identity */}
      <motion.header variants={fadeUp} initial="initial" animate="animate" className="profile__header">
        <div className="profile__avatar-wrap">
          <div className="profile__avatar">
            {name.charAt(0).toUpperCase()}
          </div>
          <div className="profile__avatar-glow" />
        </div>
        
        <div className="profile__identity">
          <h1 className="profile__name">{name}</h1>
          <p className="profile__course">Ciência da Computação • PUC Minas</p>
        </div>
      </motion.header>

      <div className="profile__layout">
        
        {/* Left Col: Stats */}
        <div className="profile__stats-col">
          <motion.div variants={fadeUp} initial="initial" animate="animate" style={{ transitionDelay: '0.1s' }}>
            <Card variant="glass" className="profile__stat-card">
              <div className="profile__stat-icon" style={{ color: 'var(--primary-500)' }}>
                <Clock size={24} strokeWidth={1.5} />
              </div>
              <div className="profile__stat-info">
                <span className="profile__stat-value">{totalHours.toFixed(1)}h</span>
                <span className="profile__stat-label">Estudadas nesta semana</span>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={fadeUp} initial="initial" animate="animate" style={{ transitionDelay: '0.2s' }}>
            <Card variant="glass" className="profile__stat-card">
              <div className="profile__stat-icon" style={{ color: 'var(--secondary-500)' }}>
                <TrendingUp size={24} strokeWidth={1.5} />
              </div>
              <div className="profile__stat-info">
                <span className="profile__stat-value">{streak}</span>
                <span className="profile__stat-label">Dias de sequência</span>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={fadeUp} initial="initial" animate="animate" style={{ transitionDelay: '0.3s' }}>
            <Card variant="glass" className="profile__stat-card">
              <div className="profile__stat-icon" style={{ color: 'var(--accent-500)' }}>
                <Award size={24} strokeWidth={1.5} />
              </div>
              <div className="profile__stat-info">
                <span className="profile__stat-value">{subjects.length}</span>
                <span className="profile__stat-label">Matérias ativas</span>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Right Col: AI Profile */}
        <div className="profile__ai-col">
          <motion.div variants={fadeUp} initial="initial" animate="animate" style={{ transitionDelay: '0.4s' }}>
            <Card variant="glass" glow padding="large" className="profile__ai-card">
              <div className="profile__ai-header">
                <Brain size={24} className="profile__ai-title-icon" />
                <h2 className="profile__ai-title">Perfil de Aprendizagem</h2>
              </div>
              
              <div className="profile__ai-content">
                <p className="profile__ai-summary">
                  {profile?.summary || 'A IA ainda está analisando seus padrões de estudo. Continue registrando suas sessões para obter um perfil detalhado.'}
                </p>

                {profile?.traits?.length > 0 && (
                  <div className="profile__traits">
                    {profile.traits.map((trait, i) => (
                      <div key={i} className="profile__trait-tag">
                        <span className="profile__trait-label">{trait.label}:</span>
                        <span className="profile__trait-value">{trait.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {profile?.recommendations?.length > 0 && (
                  <div className="profile__recommendations">
                    <h4 className="profile__recs-title">Recomendações</h4>
                    <ul className="profile__recs-list">
                      {profile.recommendations.map((rec, i) => (
                        <li key={i} className="profile__rec-item">
                          <span className="profile__rec-bullet" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
