import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Brain, BookHeart, GraduationCap, Calendar,
  Activity, CalendarDays, Target, User
} from 'lucide-react';
import './ModuleOrbit.css';

const modules = [
  { path: '/strategy', icon: Brain, label: 'Estratégia', color: '#8B5CF6', angle: 0 },
  { path: '/journal', icon: BookHeart, label: 'Diário', color: '#EC4899', angle: 45 },
  { path: '/learning', icon: GraduationCap, label: 'Aprendizagem', color: '#10B981', angle: 90 },
  { path: '/calendar', icon: Calendar, label: 'Calendário', color: '#3B82F6', angle: 135 },
  { path: '/graduation', icon: Activity, label: 'Graduação', color: '#F59E0B', angle: 180 },
  { path: '/planner', icon: CalendarDays, label: 'Planner', color: '#6366F1', angle: 225 },
  { path: '/radar', icon: Target, label: 'Radar', color: '#EF4444', angle: 270 },
  { path: '/profile', icon: User, label: 'Perfil', color: '#06B6D4', angle: 315 },
];

/**
 * ModuleOrbit — Órbita Planetária Serena & Calma.
 * Entra com rotação suave, desacelera naturalmente e mantém apenas um leve respiro.
 */
export function ModuleOrbit() {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`module-orbit-space ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3D Track Rings */}
      <svg className="module-orbit-tracks" viewBox="0 0 500 500">
        <ellipse cx="250" cy="250" rx="220" ry="220" className="orbit-track orbit-track--outer" />
        <ellipse cx="250" cy="250" rx="160" ry="160" className="orbit-track orbit-track--inner" />
      </svg>

      {/* Serenely Animated Planetary Ring */}
      <div className="module-orbit-ring">
        {modules.map(({ path, icon: Icon, label, color, angle }) => (
          <button
            key={path}
            className="module-orbit-item hover-lift press-scale"
            onClick={(e) => {
              e.stopPropagation();
              navigate(path);
            }}
            style={{
              '--angle': `${angle}deg`,
              '--color': color
            }}
            aria-label={label}
          >
            <div className="module-orbit-item__glow" style={{ background: color }} />
            <div className="module-orbit-item__body">
              <Icon size={22} strokeWidth={1.8} className="module-orbit-item__icon" />
            </div>
            <span className="module-orbit-item__label">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
