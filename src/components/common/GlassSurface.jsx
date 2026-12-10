import React from 'react';

export default function GlassSurface({ children, className = '' }) {
  return <div className={`glass-surface ${className}`}>{children}</div>;
}
