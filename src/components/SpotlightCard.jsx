import { useRef } from 'react';

export function SpotlightCard({ children, className = '', as: Component = 'div', ...props }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--mouse-x', `-999px`);
    el.style.setProperty('--mouse-y', `-999px`);
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card rounded-2xl border border-border bg-surface transition-colors duration-200 ${className}`}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
