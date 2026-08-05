import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './providers/ThemeProvider';
import { Router } from './Router';

/**
 * App — Root component do Learning OS.
 * Envolve a aplicação com providers na ordem correta.
 */
export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <Router />
      </ThemeProvider>
    </BrowserRouter>
  );
}
