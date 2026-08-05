import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Brain, BookHeart, Target, GraduationCap
} from 'lucide-react';
import { Card } from '../../../design-system/components/Card/Card';
import './ModuleOrbit.css';

const modules = [
  {
    path: '/strategy',
    icon: Brain,
    label: 'Estratégia',
    description: 'Plano de estudos inteligente',
    color: 'var(--module-strategy)',
    glowRgb: '155, 100, 200',
  },
  {
    path: '/journal',
    icon: BookHeart,
    label: 'Diário',
    description: 'Registros de humor e energia',
    color: 'var(--module-journal)',
    glowRgb: '219, 165, 36',
  },
  {
    path: '/focus',
    icon: Target,
    label: 'Sessão de Foco',
    description: 'Ambiente de estudo imersivo',
    color: 'var(--module-focus)',
    glowRgb: '80, 150, 200',
  },
  {
    path: '/learning',
    icon: GraduationCap,
    label: 'Aprendizagem',
    description: 'Matérias e progresso',
    color: 'var(--module-learning)',
    glowRgb: '72, 133, 104',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * ModuleOrbit — Módulos dispostos ao redor do Nucleus.
 */
export function ModuleOrbit() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="module-orbit"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {modules.map(({ path, icon: Icon, label, description, color, glowRgb }) => (
        <motion.div key={path} variants={itemVariants}>
          <Card
            variant="glass"
            interactive
            glow
            glowColor={glowRgb}
            padding="compact"
            className="module-orbit__card"
            onClick={() => navigate(path)}
          >
            <div className="module-orbit__icon" style={{ color }}>
              <Icon size={22} strokeWidth={1.6} />
            </div>
            <div className="module-orbit__info">
              <span className="module-orbit__label">{label}</span>
              <span className="module-orbit__desc">{description}</span>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}
