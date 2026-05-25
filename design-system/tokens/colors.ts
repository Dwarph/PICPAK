/**
 * PicPak color ramps and semantic aliases.
 * @see DESIGN.md — Colors
 */

export const red = {
  50: '#FDF3F2',
  100: '#F9D9D6',
  200: '#F2B5AF',
  300: '#E8877E',
  400: '#D85A4E',
  500: '#D03E32',
  600: '#B83228',
  700: '#962820',
  800: '#741E18',
  900: '#521410',
} as const;

export const neutral = {
  0: '#FFFFFF',
  50: '#FAF8F5',
  100: '#F3F0EB',
  200: '#E8E4DF',
  300: '#D9D4CD',
  400: '#C4BEB5',
  500: '#A8A196',
  600: '#8A837A',
  700: '#6B655E',
  800: '#4D4843',
  900: '#2E2B28',
} as const;

export const teal = {
  50: '#E8F7FB',
  100: '#C5EBF4',
  200: '#8FD6E8',
  300: '#52BDD6',
  400: '#1BA5C4',
  500: '#038FB4',
  600: '#027A9C',
  700: '#026484',
  800: '#014F6C',
  900: '#013A54',
} as const;

/** Semantic tokens — map to ramps in CSS and app code */
export const colors = {
  primary: red[500],
  primaryDark: red[600],
  onPrimary: '#FFFFFF',
  ink: '#1A1A1A',
  surface: neutral[0],
  onSurface: '#1A1A1A',
  page: neutral[50],
  border: neutral[200],
  borderHairline: neutral[100],
  productTeal: teal[500],
  onProductTeal: '#FFFFFF',
  /** Muted / disabled UI */
  disabled: neutral[300],
  disabledIcon: neutral[300],
  caption: neutral[600],
  placeholder: neutral[400],
} as const;

export type RedScale = keyof typeof red;
export type NeutralScale = keyof typeof neutral;
export type TealScale = keyof typeof teal;
