import './Tag.css';

/**
 * Tag — Etiqueta/badge minimalista.
 * @param {object} props
 * @param {'subtle'|'primary'|'success'|'warning'|'danger'} props.variant
 * @param {boolean} props.dot - Mostrar dot indicator
 */
export function Tag({
  children,
  variant = 'subtle',
  dot = false,
  className = '',
  ...props
}) {
  return (
    <span className={`los-tag los-tag--${variant} ${className}`} {...props}>
      {dot && <span className="los-tag__dot" />}
      {children}
    </span>
  );
}
