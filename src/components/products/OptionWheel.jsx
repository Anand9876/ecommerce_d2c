import React from 'react';

export default function OptionWheel({ items, value, onChange }) { return <div className="option-wheel">{items.map((item, index) => <button key={item} className={value === index ? 'selected' : ''} onClick={() => onChange(index)}>{item}</button>)}</div>; }
