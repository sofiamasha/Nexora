import { useTheme } from '../../app/providers/ThemeProvider';
import './AmbientBackground.css';

/**
 * AmbientBackground — O fundo vivo do Learning OS.
 * Cria a atmosfera imersiva de acordo com o horário do dia.
 */
export function AmbientBackground() {
  const { theme } = useTheme();

  return (
    <div className={`ambient-bg ambient-bg--${theme}`} aria-hidden="true">
      {/* Noise grain texture for depth */}
      <div className="ambient-bg__noise" />

      {/* Main gradient blobs */}
      <div className="ambient-bg__blob ambient-bg__blob--primary" />
      <div className="ambient-bg__blob ambient-bg__blob--secondary" />
      <div className="ambient-bg__blob ambient-bg__blob--accent" />

      {/* Subtle floating particles (only visible in dark themes) */}
      <div className="ambient-bg__particles" />
    </div>
  );
}
