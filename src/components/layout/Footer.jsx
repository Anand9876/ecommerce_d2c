import React from 'react';
import { Zap } from 'lucide-react';

export default function Footer() {
  return <footer><div className="brand"><span className="brand-mark"><Zap size={15} fill="currentColor" /></span><span>GetIt</span></div><span>Better gear for better days.</span><span>© 2024 GetIt Industries</span></footer>;
}
