import React from 'react';
import { ArrowUpRight } from 'lucide-react';
export default function ScrollStack({ items, onSelect }) { return <section className="scroll-stack">{items.map((item, index) => <button key={item.id} className="stack-item" style={{ '--stack': index }} onClick={() => onSelect(item)}><span>{String(index + 1).padStart(2, '0')}</span><div><small>{item.category}</small><h3>{item.name}</h3><p>{item.description}</p></div><ArrowUpRight size={18} /></button>)}</section>; }
