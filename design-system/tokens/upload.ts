/**
 * Upload flow — grid, crop, progress, complete.
 * @see DESIGN.md — Upload photo flow
 * Paper: `2M0-0` · `2M1-0` · `2PS-0` · `2R4-0`
 */

import { deviceBase } from './device.js';

/** PicPak screen aspect — use for all upload thumbs and crop window */
export const uploadPhotoAspect = deviceBase.photoCropAspect;

/** Carousel thumb on progress / complete screens (Paper: 72×53) */
export const uploadCarouselThumbWidth = 72;

export const uploadCarouselThumb = {
  width: uploadCarouselThumbWidth,
  height: Math.round(uploadCarouselThumbWidth / uploadPhotoAspect),
  gap: 10,
  radius: 10,
} as const;

/** Batch progress bar */
export const uploadProgressBar = {
  height: 8,
  track: 'neutral-200',
  fill: 'primary',
} as const;

/** Progress hero device on upload screens */
export const uploadDeviceHeroWidth = 240;

/** Crop preview device on crop screen */
export const uploadDeviceCropWidth = 180;

/** Page backgrounds */
export const uploadPageBackground = {
  default: 'neutral-50',
  complete: 'red-50',
} as const;

export type UploadCarouselThumbState = 'queued' | 'uploading' | 'on-device';

/**
 * Width × height for a landscape upload thumb at a given width.
 */
export function uploadThumbDimensions(width: number) {
  return {
    width,
    height: Math.round(width / uploadPhotoAspect),
  };
}

/**
 * Progress bar fill ratio (0–1) from processed count.
 */
export function uploadProgressRatio(processed: number, total: number) {
  if (total <= 0) return 0;
  return Math.min(1, Math.max(0, processed / total));
}
