/**
 * Audio management utilities for the Spinner Wheel
 */

// Audio file paths (relative to public folder or use import for bundler)
const TICK_SOUND_PATH = '/media/spinner-wheel-tick.ed534739.mp3'
const CELEBRATION_SOUND_PATH = '/media/spinner-wheel-celebration.89c51ecc.mp3'

let tickAudio = null
let celebrationAudio = null
let lastTickTime = 0

// Minimum interval between tick sounds (ms)
const TICK_THROTTLE_MS = 45

/**
 * Initialize audio elements
 */
export function initAudio() {
  if (!tickAudio) {
    tickAudio = new Audio(TICK_SOUND_PATH)
    tickAudio.volume = 0.5
  }

  if (!celebrationAudio) {
    celebrationAudio = new Audio(CELEBRATION_SOUND_PATH)
    celebrationAudio.volume = 0.7
  }
}

/**
 * Play tick sound (throttled)
 */
export function playTickSound() {
  const now = Date.now()

  if (now - lastTickTime < TICK_THROTTLE_MS) {
    return
  }

  lastTickTime = now

  if (!tickAudio) {
    initAudio()
  }

  // Reset and play
  tickAudio.currentTime = 0
  tickAudio.play().catch(() => {
    // Ignore autoplay errors
  })
}

/**
 * Play celebration sound
 */
export function playCelebrationSound() {
  if (!celebrationAudio) {
    initAudio()
  }

  celebrationAudio.currentTime = 0
  celebrationAudio.play().catch(() => {
    // Ignore autoplay errors
  })
}

/**
 * Stop all sounds
 */
export function stopAllSounds() {
  if (tickAudio) {
    tickAudio.pause()
    tickAudio.currentTime = 0
  }

  if (celebrationAudio) {
    celebrationAudio.pause()
    celebrationAudio.currentTime = 0
  }
}

/**
 * Set tick sound volume
 * @param {number} volume - Volume level (0-1)
 */
export function setTickVolume(volume) {
  if (!tickAudio) {
    initAudio()
  }
  tickAudio.volume = Math.max(0, Math.min(1, volume))
}

/**
 * Set celebration sound volume
 * @param {number} volume - Volume level (0-1)
 */
export function setCelebrationVolume(volume) {
  if (!celebrationAudio) {
    initAudio()
  }
  celebrationAudio.volume = Math.max(0, Math.min(1, volume))
}

/**
 * Create an audio manager instance
 * @returns {Object} Audio manager with tick and celebration controls
 */
export function createAudioManager() {
  const tickAudio = new Audio(TICK_SOUND_PATH)
  const celebrationAudio = new Audio(CELEBRATION_SOUND_PATH)
  let lastPlay = Date.now()

  tickAudio.volume = 0.5
  celebrationAudio.volume = 0.7

  return {
    tickAudio,
    celebrationAudio,

    playTick() {
      const now = Date.now()
      if (now - lastPlay < TICK_THROTTLE_MS) return

      lastPlay = now
      tickAudio.currentTime = 0
      tickAudio.play().catch(() => {})
    },

    playCelebration() {
      celebrationAudio.currentTime = 0
      celebrationAudio.play().catch(() => {})
    },

    stopAll() {
      tickAudio.pause()
      tickAudio.currentTime = 0
      celebrationAudio.pause()
      celebrationAudio.currentTime = 0
    },

    setVolume(tick, celebration) {
      if (tick !== undefined) tickAudio.volume = Math.max(0, Math.min(1, tick))
      if (celebration !== undefined)
        celebrationAudio.volume = Math.max(0, Math.min(1, celebration))
    },
  }
}

export default {
  initAudio,
  playTickSound,
  playCelebrationSound,
  stopAllSounds,
  setTickVolume,
  setCelebrationVolume,
  createAudioManager,
}
