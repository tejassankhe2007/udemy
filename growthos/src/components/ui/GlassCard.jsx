export function GlassCard({ children, className = '', interactive = false, style = {} }) {
  return (
    <div
      className={`glass-card ${interactive ? 'glass-card-interactive' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
