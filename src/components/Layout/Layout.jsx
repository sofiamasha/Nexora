import { Outlet } from 'react-router-dom';
import { CommandBar } from '../Navigation/CommandBar';
import { AmbientBackground } from '../Ambient/AmbientBackground';
import './Layout.css';

/**
 * AppLayout — Layout principal com fundo vivo, conteúdo e Command Bar.
 */
export function AppLayout() {
  return (
    <div className="app-layout">
      <AmbientBackground />
      <main className="app-layout__content">
        <Outlet />
      </main>
      <CommandBar />
    </div>
  );
}

/**
 * FocusLayout — Layout imersivo para sessão de estudo.
 * Sem navegação, tela inteira, foco total.
 */
export function FocusLayout({ children }) {
  return (
    <div className="focus-layout">
      <AmbientBackground />
      {children}
    </div>
  );
}
