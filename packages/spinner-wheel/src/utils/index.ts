/**
 * Utility exports
 */

export {
  SEGMENT_COLORS,
  CONFETTI_COLORS,
  DEFAULT_ENTRIES,
  getSegmentColor,
  truncateText,
  generateSegments,
} from './colors';

export {
  makeId,
  getParamValue,
  debounce,
  throttle,
  parseEntriesFromString,
  parseCommaInput,
  serializeEntriesToUrl,
  compressEntries,
  decompressEntries,
  updateUrlWithEntries,
  getShareableUrl,
  parseEntriesFromUrl,
} from './helpers';

export { createAudioManager } from './audio';
export type { AudioManager } from './audio';
