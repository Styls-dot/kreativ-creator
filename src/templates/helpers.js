import { logo } from '../brand/tokens.js';

export function logoSrc(isDark) {
  return isDark ? logo.whiteSrc : logo.colorSrc;
}

export const colorLogoSrc = logo.colorSrc;
export const whiteLogoSrc = logo.whiteSrc;
