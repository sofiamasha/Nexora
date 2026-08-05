import { Greeting } from './components/Greeting';
import { Nucleus } from './components/Nucleus';
import { InsightWhisper } from './components/InsightWhisper';
import { ModuleOrbit } from './components/ModuleOrbit';
import './Home.css';

/**
 * Home — O ambiente vivo do Learning OS.
 * Centro: Nucleus + Greeting + Insight.
 * Ao redor: Módulos.
 */
export function Home() {
  return (
    <div className="home">
      {/* ── Núcleo central ── */}
      <section className="home__nucleus-section">
        <Greeting />
        <Nucleus />
        <InsightWhisper />
      </section>

      {/* ── Módulos ao redor ── */}
      <section className="home__modules-section">
        <span className="home__modules-label">Módulos</span>
        <ModuleOrbit />
      </section>
    </div>
  );
}
