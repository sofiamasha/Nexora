import { Outlet } from 'react-router-dom';
import { Sidebar } from '../Navigation/Sidebar';
import './Layout.css';

/**
 * AppLayout — Layout principal com sidebar + conteúdo.
 */
export function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-layout__content">
        <Outlet />
      </main>
    </div>
  );
}

/**
 * FocusLayout — Layout imersivo para sessão de estudo.
 * Sem sidebar, tela inteira, foco total.
 */
export function FocusLayout({ children }) {
  return (
    <div className="focus-layout">
      {children}
    </div>
  );
}
