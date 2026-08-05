import './Card.css';

/**
 * Card — Componente atômico do Design System.
 * Glass card com variantes para diferentes contextos.
 * @param {object} props
 * @param {'glass'|'solid'|'soft'|'elevated'} props.variant
 * @param {'compact'|'default'|'spacious'} props.padding
 * @param {boolean} props.interactive
 * @param {boolean} props.glow
 * @param {string} props.glowColor - CSS rgb values for glow, e.g. "155, 128, 225"
 */
export function Card({
  children,
  variant = 'glass',
  padding = 'default',
  interactive = false,
  glow = false,
  glowColor,
  className = '',
  style = {},
  onClick,
  ...props
}) {
  const classes = [
    'los-card',
    `los-card--${variant}`,
    padding !== 'default' && `los-card--${padding}`,
    interactive && 'los-card--interactive',
    glow && 'los-card--glow',
    className,
  ].filter(Boolean).join(' ');

  const cardStyle = glowColor
    ? { ...style, '--card-glow-rgb': glowColor }
    : style;

  return (
    <div
      className={classes}
      onClick={onClick}
      style={cardStyle}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      {...props}
    >
      {children}
    </div>
  );
}

/* ── Subcomponents ── */
Card.Header = function CardHeader({ children, className = '', ...props }) {
  return <div className={`los-card__header ${className}`} {...props}>{children}</div>;
};

Card.Title = function CardTitle({ children, className = '', ...props }) {
  return <h3 className={`los-card__title ${className}`} {...props}>{children}</h3>;
};

Card.Subtitle = function CardSubtitle({ children, className = '', ...props }) {
  return <p className={`los-card__subtitle ${className}`} {...props}>{children}</p>;
};

Card.Content = function CardContent({ children, className = '', ...props }) {
  return <div className={`los-card__content ${className}`} {...props}>{children}</div>;
};

Card.Footer = function CardFooter({ children, className = '', ...props }) {
  return <div className={`los-card__footer ${className}`} {...props}>{children}</div>;
};
