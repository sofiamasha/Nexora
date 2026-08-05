import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppLayout } from '../components/Layout/Layout';
import { Home } from '../features/home/Home';
import { Strategy } from '../features/strategy/Strategy';
import { Journal } from '../features/journal/Journal';
import { Focus } from '../features/focus/Focus';
import { Learning } from '../features/learning/Learning';
import { PageTransition } from '../components/Transitions/PageTransition';

/**
 * Router — Definição de rotas do Learning OS.
 */
export function Router() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<PageTransition><Home /></PageTransition>} />
          <Route path="strategy" element={<PageTransition><Strategy /></PageTransition>} />
          <Route path="journal" element={<PageTransition><Journal /></PageTransition>} />
          <Route path="focus" element={<PageTransition><Focus /></PageTransition>} />
          <Route path="learning" element={<PageTransition><Learning /></PageTransition>} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
