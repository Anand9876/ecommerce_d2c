import React from 'react';
import { NavLink } from 'react-router-dom';

export default function BubbleMenu() {
  const links = [['/', 'Home'], ['/cards', 'Cards'], ['/products', 'Products'], ['/cart', 'Cart'], ['/profile', 'Profile']];
  return <nav className="bubble-menu">{links.map(([path, label]) => <NavLink key={path} to={path} className={({ isActive }) => isActive ? 'active' : ''} end={path === '/'}>{label}</NavLink>)}</nav>;
}
