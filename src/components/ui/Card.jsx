const PADDINGS = {
  sm: 'p-4 sm:p-5',
  md: 'p-6',
  lg: 'p-7 sm:p-8',
}

export function Card({
  children,
  className = '',
  interactive = false,
  padding = 'md',
}) {
  return (
    <div
      className={`glass-panel rounded-2xl ${PADDINGS[padding] || PADDINGS.md} ${
        interactive ? 'glass-panel-interactive' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
