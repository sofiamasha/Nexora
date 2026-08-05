import './Button.css';

/**
 * Button — Componente atômico do Design System.
 * @param {object} props
 * @param {'primary'|'secondary'|'ghost'|'glass'|'danger'} props.variant
 * @param {'sm'|'md'|'lg'} props.size
 * @param {boolean} props.icon - Se é um botão apenas com ícone
 * @param {boolean} props.full - Largura total
 * @param {React.ReactNode} props.leftIcon
 * @param {React.ReactNode} props.rightIcon
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon = false,
  full = false,
  leftIcon,
  rightIcon,
  className = '',
  ...props
}) {
  const classes = [
    'los-btn',
    `los-btn--${variant}`,
    size !== 'md' && `los-btn--${size}`,
    icon && 'los-btn--icon',
    full && 'los-btn--full',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button className={classes} {...props}>
      {leftIcon && <span className="los-btn__icon">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="los-btn__icon">{rightIcon}</span>}
    </button>
  );
}
