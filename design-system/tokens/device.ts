/**
 * PicPak hardware vector — dimensions and colourways.
 * Chin, button, and label scale per preset (tuned in Paper).
 * @see DESIGN.md — Device
 */

import { colors, neutral, red, teal } from './colors.js';

export const deviceBase = {
  width: 106,
  height: 109,
  padding: 7,
  gap: 9,
  chinHeight: 18,
  buttonSize: 18,
  labelFontSize: 7,
  borderRadius: 3,
  screenRadius: 1,
  /** Inner screen aspect (width : height) at base inset */
  screenAspect: 92 / 68,
  /** Photo crop target — matches e-ink screen (alias for upload/crop UI) */
  photoCropAspect: 92 / 68,
} as const;

export type DeviceColourway = 'red' | 'white' | 'teal';

export const deviceColourways = {
  red: {
    body: red[500],
    button: red[700],
    label: neutral[50],
  },
  white: {
    body: neutral[50],
    button: neutral[200],
    label: red[500],
  },
  teal: {
    body: teal[500],
    button: neutral[0],
    label: neutral[0],
  },
} as const;

export const deviceScreenFill = neutral[400];

/** Preset hero / list / sheet sizes */
export const deviceSizes = {
  base: 106,
  list: 56,
  sheet: 140,
  hero: 220,
} as const;

/** Paper-tuned controls — clone `XU-0` / `VP-0` on Home v2, do not hardcode 18px at all sizes */
export const deviceTunedControls = {
  [deviceSizes.list]: {
    chinHeight: 12,
    buttonSize: 9,
    buttonHeight: 9,
    labelFontSize: 7,
    labelLineHeight: 10,
    screenHeight: 33,
    gap: 5,
    padding: 4,
    bodyHeight: 58,
  },
  [deviceSizes.base]: {
    chinHeight: deviceBase.chinHeight,
    buttonSize: deviceBase.buttonSize,
    buttonHeight: deviceBase.buttonSize,
    labelFontSize: deviceBase.labelFontSize,
    screenHeight: 68,
    gap: deviceBase.gap,
    padding: deviceBase.padding,
    bodyHeight: deviceBase.height,
  },
  [deviceSizes.sheet]: {
    chinHeight: 14,
    buttonSize: 12,
    buttonHeight: 12,
    labelFontSize: 8,
    screenHeight: 86,
    gap: 27,
    padding: 9,
    bodyHeight: 145,
  },
  [deviceSizes.hero]: {
    chinHeight: 27,
    buttonSize: 26,
    buttonHeight: 27,
    labelFontSize: 12,
    screenHeight: 144,
    gap: 19,
    padding: 15,
    bodyHeight: 220,
  },
} as const;

function controlsForWidth(bodyWidth: number) {
  const tuned =
    deviceTunedControls[bodyWidth as keyof typeof deviceTunedControls];
  if (tuned) return tuned;

  if (bodyWidth <= deviceSizes.list) return deviceTunedControls[deviceSizes.list];
  if (bodyWidth <= deviceSizes.base) {
    const t =
      (bodyWidth - deviceSizes.list) /
      (deviceSizes.base - deviceSizes.list);
    const list = deviceTunedControls[deviceSizes.list];
    const base = deviceTunedControls[deviceSizes.base];
    return {
      chinHeight: Math.round(list.chinHeight + (base.chinHeight - list.chinHeight) * t),
      buttonSize: Math.round(list.buttonSize + (base.buttonSize - list.buttonSize) * t),
      labelFontSize: Math.round(
        list.labelFontSize + (base.labelFontSize - list.labelFontSize) * t,
      ),
    };
  }
  if (bodyWidth <= deviceSizes.hero) {
    const t =
      (bodyWidth - deviceSizes.base) /
      (deviceSizes.hero - deviceSizes.base);
    const base = deviceTunedControls[deviceSizes.base];
    const hero = deviceTunedControls[deviceSizes.hero];
    return {
      chinHeight: Math.round(base.chinHeight + (hero.chinHeight - base.chinHeight) * t),
      buttonSize: Math.round(base.buttonSize + (hero.buttonSize - base.buttonSize) * t),
      labelFontSize: Math.round(
        base.labelFontSize + (hero.labelFontSize - base.labelFontSize) * t,
      ),
    };
  }
  return deviceTunedControls[deviceSizes.hero];
}

/**
 * Compute device frame dimensions for a target body width.
 * Preset sizes use Paper-measured screen height and frame height (VP-0, GX-0, etc.).
 */
export function deviceDimensions(bodyWidth: number) {
  const preset = deviceTunedControls[bodyWidth as keyof typeof deviceTunedControls];
  if (preset) {
    const padding = preset.padding;
    const innerWidth = bodyWidth - padding * 2;
    return {
      width: bodyWidth,
      height: preset.bodyHeight,
      padding,
      gap: preset.gap,
      chinHeight: preset.chinHeight,
      buttonSize: preset.buttonSize,
      buttonHeight: preset.buttonHeight,
      labelFontSize: preset.labelFontSize,
      screenHeight: preset.screenHeight,
      innerWidth,
    };
  }

  const scale = bodyWidth / deviceBase.width;
  const padding = Math.round(deviceBase.padding * scale);
  const gap = Math.round(deviceBase.gap * scale);
  const innerWidth = bodyWidth - padding * 2;
  const screenHeight = Math.round(innerWidth / deviceBase.screenAspect);
  const controls = controlsForWidth(bodyWidth);
  const bodyHeight = padding * 2 + gap + controls.chinHeight + screenHeight;

  return {
    width: bodyWidth,
    height: bodyHeight,
    padding,
    gap,
    chinHeight: controls.chinHeight,
    buttonSize: controls.buttonSize,
    buttonHeight: controls.buttonSize,
    labelFontSize: controls.labelFontSize,
    screenHeight,
    innerWidth,
  };
}

/** Hero preset (~220px wide) */
export const deviceHero = deviceDimensions(deviceSizes.hero);

/** Landscape thumb height for a given width (upload grid / carousel) */
export function photoThumbHeight(width: number) {
  return Math.round(width / deviceBase.photoCropAspect);
}
