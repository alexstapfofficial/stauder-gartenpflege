/** Scroll-driven wipe runs below Tailwind's `lg` breakpoint only. */
export const GALLERY_WIPE_MAX_WIDTH = 1024

/**
 * Viewport fractions, measured from the top, between which the wipe runs.
 * The tile starts at "Vorher" when its centre enters at the bottom edge and
 * has fully reached "Nachher" by the time that centre sits just above middle.
 */
export const GALLERY_WIPE_START = 1
export const GALLERY_WIPE_END = 0.45

/** Divider position in percent. 100 shows "Vorher", 0 shows "Nachher". */
export const GALLERY_SLIDER_MIN = 0
export const GALLERY_SLIDER_MAX = 100
export const GALLERY_SLIDER_DEFAULT = 50

/** Distance in percent an arrow key moves the divider. */
export const GALLERY_SLIDER_STEP = 5
