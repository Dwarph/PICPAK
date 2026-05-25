/**
 * PicPak UI copy patterns (locked strings).
 */

export const listRowStats = {
  /** W6 — locked */
  connected: '0 photos · 79% battery',
  disconnected: '0 photos',
} as const;

/** Upload flow — Paper `2M0-0` · `2M1-0` · `2PS-0` · `2R4-0` */
export const uploadCopy = {
  title: 'Add photos',
  cancel: 'Cancel',
  done: 'Done',
  doneCount: (total: number) => `Done · ${total}`,
  gridHint: (cropped: number, total: number) =>
    `Tap a photo to fit it to PicPak's screen · ${cropped} of ${total} cropped`,
  cropHint: 'Drag to reposition · 92:68',
  previewOnDevice: 'Preview on PicPak',
  uploading: 'Uploading…',
  showingOnDevice: 'Showing on your PicPak…',
  einkHelper: 'E-ink refresh takes a few seconds per photo',
  processed: 'Processed',
  progressCount: (processed: number, total: number) => `${processed} of ${total}`,
  allSet: 'All set!',
  completeSubtitle: (deviceName: string) => `Your photos are on ${deviceName}`,
  backToHome: 'Back to Home',
  removePhoto: 'Remove photo',
} as const;
