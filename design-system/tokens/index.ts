/**
 * PicPak design tokens — programmatic API.
 * CSS mirror: design-system/css/tokens.css
 */

export * from './colors.js';
export * from './typography.js';
export * from './spacing.js';
export * from './radii.js';
export * from './device.js';
export * from './copy.js';
export * from './upload.js';

export const meta = {
  name: 'PicPak',
  version: 'alpha',
  northStar: 'Desk Joy',
  /** Logical mobile width */
  breakpointMobile: 390,
} as const;
