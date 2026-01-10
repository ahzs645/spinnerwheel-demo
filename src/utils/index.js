/**
 * Utility exports
 */

// Helper functions
export {
  formatNumber,
  randomIntFromInterval,
  makeId,
  getParamValue,
  gaTrackEvent,
  debounce,
  throttle,
  parseEntriesFromString,
  parseCommaInput,
} from './helpers'

// Color utilities
export {
  WHEEL_COLORS,
  CONFETTI_COLORS,
  BASE_COLORS,
  LIGHTER_COLORS,
  SEGMENT_COLORS,
  DEFAULT_ENTRIES,
  getSegmentColor,
  generateSegments,
  truncateText,
} from './colors'

// Audio utilities
export {
  initAudio,
  playTickSound,
  playCelebrationSound,
  stopAllSounds,
  setTickVolume,
  setCelebrationVolume,
  createAudioManager,
} from './audio'
