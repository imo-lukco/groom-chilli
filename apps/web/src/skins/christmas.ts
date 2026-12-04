import { lazy } from 'react';
import type { Skin } from './types';
import './christmas.css';

export const christmas: Skin = {
  id: 'christmas',
  dates: { from: '12-01', to: '01-06' },
  heroEmoji: '🎄',
  favicon: '🎄',
  tagline: 'Rate the spiciness of your tasks... naughty or nice?',
  confettiHappy: ['🎄', '🌶️', '🎁', '⭐', '❄️', '🦌', '🍪'],
  confettiSad: ['🪨', '🧦', '🥶', '🌨️', '💔', '😿', '🧊', '🫠'],
  bannerDecor: lazy(() => import('./ChristmasSnow')),
  playerAvatars: ['🎅', '🤶', '🧑‍🎄', '🧝', '🦌', '⛄', '🐧', '🍪', '🎁', '🎄'],
};
