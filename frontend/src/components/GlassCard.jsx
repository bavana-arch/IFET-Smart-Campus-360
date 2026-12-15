import React from 'react';

export function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`glass-panel rounded-2xl ${hover ? 'glass-panel-hover' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
