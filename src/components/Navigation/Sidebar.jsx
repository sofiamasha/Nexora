import { NavLink } from 'react-router-dom';
import {
  Home, Brain, BookHeart, Target, GraduationCap,
  Sun, Moon,
} from 'lucide-react';
import { useTheme } from '../../app/providers/ThemeProvider';
import './Sidebar.css';

const navItems = [
  { path: '/', icon: Home, label: 'Home', id: 'nav-home' },
  { path: '/strategy', icon: Brain, label: 'Estratégia', id: 'nav-strategy' },
  { path: '/journal', icon: BookHeart, label: 'Diário', id: 'nav-journal' },
  { path: '/focus', icon: Target, label: 'Foco', id: 'nav-focus' },
  { path: '/learning', icon: GraduationCap, label: 'Aprendizagem', id: 'nav-learning' },
];

export function Sidebar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="sidebar" role="navigation" aria-label="Navegação principal">
      {/* Logo */}
      <div className="sidebar__logo" title="Learning OS">
        N
      </div>

      {/* Navigation */}
      <nav className="sidebar__nav">
        {navItems.map(({ path, icon: Icon, label, id }) => (
          <NavLink
            key={path}
            to={path}
            id={id}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
            end={path === '/'}
          >
            <Icon size={20} strokeWidth={1.8} />
            <span className="sidebar__tooltip">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="sidebar__bottom">
        <button
          className="sidebar__theme-toggle"
          onClick={toggleTheme}
          aria-label="Alternar tema"
          title={theme === 'morning' ? 'Modo noturno' : 'Modo diurno'}
        >
          {theme === 'morning' ? (
            <Moon size={18} strokeWidth={1.8} />
          ) : (
            <Sun size={18} strokeWidth={1.8} />
          )}
        </button>
      </div>
    </aside>
  );
}
