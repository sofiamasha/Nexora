import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppLayout, FocusLayout } from '../components/Layout/Layout';
import { Home } from '../features/home/Home';
import { Strategy } from '../features/strategy/Strategy';
import { Journal } from '../features/journal/Journal';
import { Focus } from '../features/focus/Focus';
import { Learning } from '../features/learning/Learning';
import { Graduation } from '../features/graduation/Graduation';
import { Profile } from '../features/profile/Profile';
import { Calendar } from '../features/calendar/Calendar';
import { Planner } from '../features/planner/Planner';
import { Radar } from '../features/radar/Radar';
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
          <Route path="learning" element={<PageTransition><Learning /></PageTransition>} />
          
          {/* Novos Módulos */}
          <Route path="calendar" element={<PageTransition><Calendar /></PageTransition>} />
          <Route path="graduation" element={<PageTransition><Graduation /></PageTransition>} />
          <Route path="planner" element={<PageTransition><Planner /></PageTransition>} />
          <Route path="radar" element={<PageTransition><Radar /></PageTransition>} />
          <Route path="profile" element={<PageTransition><Profile /></PageTransition>} />
        </Route>
        
        {/* Focus Layout (Immersion Mode) */}
        <Route element={<FocusLayout />}>
          <Route path="focus" element={<PageTransition><Focus /></PageTransition>} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
