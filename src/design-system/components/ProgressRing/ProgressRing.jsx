import { useEffect, useRef } from 'react';
import './ProgressRing.css';

/**
 * ProgressRing — Anel de progresso circular elegante.
 * @param {object} props
 * @param {number} props.value - 0 a 100
 * @param {number} props.size - Tamanho em px (default: 80)
 * @param {number} props.strokeWidth - Espessura do anel (default: 6)
 * @param {string} props.color - CSS color para o preenchimento
 * @param {'sm'|'md'|'lg'} props.sizeVariant
 * @param {boolean} props.glow
 * @param {React.ReactNode} props.label - Conteúdo central
 */
export function ProgressRing({
  value = 0,
  size = 80,
  strokeWidth = 6,
  color = 'var(--primary-500)',
  sizeVariant = 'md',
  glow = false,
  label,
  caption,
  className = '',
}) {
  const circleRef = useRef(null);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedValue = Math.min(100, Math.max(0, value));
  const offset = circumference - (clampedValue / 100) * circumference;

  useEffect(() => {
    if (circleRef.current) {
      circleRef.current.style.strokeDashoffset = offset;
    }
  }, [offset]);

  const classes = [
    'los-progress-ring',
    `los-progress-ring--${sizeVariant}`,
    glow && 'los-progress-ring--glow',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} style={{ width: size, height: size }}>
      <svg
        className="los-progress-ring__svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          className="los-progress-ring__bg"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          ref={circleRef}
          className="los-progress-ring__fill"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
        />
      </svg>
      <div className="los-progress-ring__label">
        {label !== undefined ? (
          label
        ) : (
          <>
            <span className="los-progress-ring__value">{Math.round(clampedValue)}%</span>
            {caption && <span className="los-progress-ring__caption">{caption}</span>}
          </>
        )}
      </div>
    </div>
  );
}
