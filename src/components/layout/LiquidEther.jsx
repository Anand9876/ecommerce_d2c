import React, { useState } from 'react';

export default function LiquidEther({ colors = ['#FFFFFF', '#FFFFFF', '#FFFFFF'], autoDemo = true }) {
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  return <div className="liquid-ether" onPointerMove={(event) => { const box = event.currentTarget.getBoundingClientRect(); setPointer({ x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100 }); }} style={{ '--ether-a': colors[0], '--ether-b': colors[1], '--ether-c': colors[2], '--ether-x': `${pointer.x}%`, '--ether-y': `${pointer.y}%` }} aria-hidden="true"><span className="ether-blob ether-blob-a" /><span className="ether-blob ether-blob-b" /><span className="ether-blob ether-blob-c" /><span className={`ether-cursor ${autoDemo ? 'auto-demo' : ''}`} /></div>;
}
