/**
 * PicPak spacing scale (4px base, 8px rhythm).
 * @see DESIGN.md — Layout
 */

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  screen: 16,
  card: 24,
  cardHero: 32,
  stackGap: 20,
  gridGap: 16,
} as const;

export const layout = {
  /** Mobile logical width */
  screenWidth: 390,
  navHeight: 56,
  navPadding: 8,
  iconButtonSize: 48,
  viewToggleSize: 40,
  profileSize: 40,
} as const;
