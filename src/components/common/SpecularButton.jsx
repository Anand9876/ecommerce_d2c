import React from 'react';

export default function SpecularButton({ children, onClick }) {
  return <button className="specular-button" onClick={onClick}><span>{children}</span><i /></button>;
}
