import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home, Brain, BookHeart, Target, GraduationCap,
  Calendar, User, CalendarDays, Activity, Sun, Moon, Mic
} from 'lucide-react';
import { useTheme } from '../../app/providers/ThemeProvider';
import { VoiceAssistantModal } from '../Voice/VoiceAssistantModal';
import './CommandBar.css';

const mainItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/strategy', icon: Brain, label: 'Estratégia' },
  { path: '/journal', icon: BookHeart, label: 'Diário' },
  // Focus is central button
  { path: '/learning', icon: GraduationCap, label: 'Aprendizagem' },
  { path: '/calendar', icon: Calendar, label: 'Calendário' },
];

const secondaryItems = [
  { path: '/graduation', icon: Activity, label: 'Graduação' },
  { path: '/planner', icon: CalendarDays, label: 'Planner' },
  { path: '/radar', icon: Target, label: 'Radar' },
  { path: '/profile', icon: User, label: 'Perfil' },
];

export function CommandBar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);

  // Hide command bar in focus mode
  if (location.pathname === '/focus') return null;

  return (
    <>
      <VoiceAssistantModal isOpen={isVoiceOpen} onClose={() => setIsVoiceOpen(false)} />
      <div className="command-bar-wrapper fade-slide-in">
      <nav className="command-bar" role="navigation" aria-label="Navegação principal">
        
        {/* Main Nav Items */}
        <div className="command-bar__group">
          {mainItems.slice(0, 3).map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path || (path === '/' && location.pathname === '');
            return (
              <NavLink
                key={path}
                to={path}
                className={`command-bar__item hover-lift ${isActive ? 'command-bar__item--active' : ''}`}
                end={path === '/'}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="command-bar__active-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon size={20} strokeWidth={isActive ? 2 : 1.8} className="command-bar__icon" />
                <span className="command-bar__tooltip">{label}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Central Focus Button */}
        <div className="command-bar__center">
          <button
            className="command-bar__focus-btn hover-lift press-scale"
            onClick={() => navigate('/focus')}
            aria-label="Iniciar sessão de foco"
          >
            <div className="command-bar__focus-glow" />
            <Target size={24} strokeWidth={2} />
          </button>
        </div>

        {/* Main Nav Items Continued */}
        <div className="command-bar__group">
          {mainItems.slice(3).map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <NavLink
                key={path}
                to={path}
                className={`command-bar__item hover-lift ${isActive ? 'command-bar__item--active' : ''}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="command-bar__active-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon size={20} strokeWidth={isActive ? 2 : 1.8} className="command-bar__icon" />
                <span className="command-bar__tooltip">{label}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="command-bar__divider" />

        {/* Secondary Nav Items & Theme */}
        <div className="command-bar__group command-bar__secondary">
          {secondaryItems.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <NavLink
                key={path}
                to={path}
                className={`command-bar__item hover-lift ${isActive ? 'command-bar__item--active' : ''}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="command-bar__active-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon size={18} strokeWidth={isActive ? 2 : 1.8} className="command-bar__icon" />
                <span className="command-bar__tooltip">{label}</span>
              </NavLink>
            );
          })}
          
          <button
            className="command-bar__item hover-lift"
            onClick={() => setIsVoiceOpen(true)}
            aria-label="IA por Voz"
          >
            <Mic size={18} />
            <span className="command-bar__tooltip">IA Voz</span>
          </button>

          <button
            className="command-bar__item hover-lift"
            onClick={toggleTheme}
            aria-label="Alternar tema"
          >
            {theme === 'morning' ? <Moon size={18} /> : <Sun size={18} />}
            <span className="command-bar__tooltip">Tema</span>
          </button>
        </div>
      </nav>
    </div>
    </>
  );
}
