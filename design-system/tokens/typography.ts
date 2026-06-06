/**
 * PicPak typography scale.
 * @see DESIGN.md — Typography
 */

export const fontFamily = {
  display: '"Plus Jakarta Sans", system-ui, sans-serif',
  body: '"Instrument Sans", system-ui, sans-serif',
  mono: '"SF Mono", ui-monospace, "Cascadia Code", monospace',
} as const;

export const typography = {
  display: {
    fontFamily: fontFamily.display,
    fontSize: '32px',
    fontWeight: 700,
    lineHeight: 1.15,
    letterSpacing: '-0.02em',
  },
  headlineLg: {
    fontFamily: fontFamily.display,
    fontSize: '24px',
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: '-0.01em',
  },
  headlineMd: {
    fontFamily: fontFamily.display,
    fontSize: '20px',
    fontWeight: 600,
    lineHeight: 1.25,
  },
  bodyMd: {
    fontFamily: fontFamily.body,
    fontSize: '16px',
    fontWeight: 400,
    lineHeight: 1.5,
  },
  /** Primary / secondary / destructive pill & bar buttons — Paper 1XK-0 */
  button: {
    fontFamily: fontFamily.body,
    fontSize: '16px',
    fontWeight: 600,
    lineHeight: '20px',
  },
  /** Hero Connect CTA — Paper 1H2-0 */
  buttonCompact: {
    fontFamily: fontFamily.body,
    fontSize: '14px',
    fontWeight: 600,
    lineHeight: '18px',
  },
  bodySm: {
    fontFamily: fontFamily.body,
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: 1.45,
  },
  labelCaps: {
    fontFamily: fontFamily.body,
    fontSize: '11px',
    fontWeight: 600,
    lineHeight: 1,
    letterSpacing: '0.08em',
    textTransform: 'uppercase' as const,
  },
  accentEmphasis: {
    fontFamily: fontFamily.display,
    fontSize: '22px',
    fontWeight: 600,
    lineHeight: 1.2,
    color: 'var(--picpak-primary)',
  },
  monoSm: {
    fontFamily: fontFamily.mono,
    fontSize: '12px',
    fontWeight: 400,
    lineHeight: 1.4,
  },
} as const;
