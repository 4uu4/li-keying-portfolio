import React from 'react';
import { createRoot } from 'react-dom/client';
import { HeroTitleMotion } from './HeroTitleMotion';
import { RotatingBadge } from './RotatingBadge';

createRoot(document.getElementById('hero-title')!).render(<HeroTitleMotion />);
createRoot(document.getElementById('hero-badge-root')!).render(
  <RotatingBadge onClick={() => document.querySelector<HTMLAnchorElement>('.explore-link')?.click()} />
);
