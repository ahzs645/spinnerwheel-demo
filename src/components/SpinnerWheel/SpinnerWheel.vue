<template>
  <div class="wheel-canvas" :class="{ 'is-spinning': wheelSpinning }">
    <!-- White circular background (visible on narrow screens) -->
    <div class="bg-spinner-wheel"></div>

    <!-- Wheel ring background -->
    <img
      class="wheel-ring"
      src="/wheel-ring.svg"
      alt="wheel background"
    />

    <!-- Star pointer indicator (visible on narrow screens) -->
    <img
      class="wheel-pointer"
      src="/pointer-star.svg"
      alt="pointer"
    />

    <!-- Spin button in center -->
    <div class="spin-btn-wrap">
      <SpinnerWheelSpinButton
        class="spin-btn"
        :icon-size="32"
        :disabled="wheelSpinning"
        @spin="startSpin"
      />
    </div>

    <!-- Canvas for wheel rendering -->
    <canvas
      ref="canvas"
      id="canvas"
      :width="canvasSize"
      :height="canvasSize"
    >
      <p class="canvas-fallback">
        Sorry, your browser doesn't support canvas. Please try another.
      </p>
    </canvas>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import { Winwheel } from '../../lib/Winwheel'
import { SEGMENT_COLORS, DEFAULT_ENTRIES } from '../../utils/colors'
import { createAudioManager } from '../../utils/audio'
import SpinnerWheelSpinButton from './SpinnerWheelSpinButton.vue'

const MAX_SEGMENTS = 60
const MAX_TEXT_LENGTH = 121
const TEXT_SIZE_BASE = 26

export default {
  name: 'SpinnerWheel',

  components: {
    SpinnerWheelSpinButton,
  },

  props: {
    /**
     * Canvas size in pixels
     */
    canvasSize: {
      type: Number,
      default: 465,
    },
  },

  data() {
    return {
      theWheel: null,
      audioManager: null,
      winnerIndex: -1,
    }
  },

  computed: {
    ...mapState('wheel', ['entries', 'wheelSpinning', 'winner']),

    /**
     * Get entries to display (use defaults if empty)
     */
    displayEntries() {
      if (this.entries.length === 0) {
        return DEFAULT_ENTRIES
      }
      return this.entries
    },

    /**
     * Cheap signature of just what affects the wheel face. Only the first
     * MAX_SEGMENTS entries are rendered, so we only hash those — keeps the
     * watcher cost O(MAX_SEGMENTS) instead of O(entries.length).
     */
    wheelFaceSignature() {
      const entries = this.displayEntries
      const visible = Math.min(entries.length, MAX_SEGMENTS)
      let sig = entries.length + '|'
      for (let i = 0; i < visible; i++) {
        const e = entries[i]
        sig += (e.id || i) + ':' + e.name + '\n'
      }
      return sig
    },
  },

  watch: {
    wheelFaceSignature() {
      this.initWheel()
    },
  },

  mounted() {
    this.audioManager = createAudioManager()
    this.initWheel()
  },

  beforeDestroy() {
    this.clearWheel()
    if (this.audioManager) {
      this.audioManager.stopAll()
    }
  },

  methods: {
    ...mapMutations('wheel', [
      'SET_SPINNING',
      'SET_WINNER',
      'SET_CURRENT_SEGMENT',
      'SET_SHOW_WINNER',
    ]),

    /**
     * Initialize the wheel
     */
    initWheel() {
      this.drawAndSpin(true)
    },

    /**
     * Clear the wheel
     */
    clearWheel() {
      if (this.theWheel) {
        this.theWheel.stopAnimation(false)
        this.SET_SPINNING(false)
        this.theWheel.clearCanvas()
      }
    },

    /**
     * Start spinning the wheel
     */
    startSpin() {
      if (this.wheelSpinning || this.displayEntries.length === 0) return
      this.drawAndSpin(false)
    },

    /**
     * Draw wheel and optionally spin
     */
    drawAndSpin(isAutoSpin) {
      this.clearWheel()

      if (isAutoSpin) {
        this.startAutoSpin()
      } else {
        this.startRealSpin()
      }
    },

    /**
     * Start auto spin (idle animation)
     */
    startAutoSpin() {
      const segments = this.generateSegments()
      const rotationAngle = this.theWheel?.rotationAngle || 0

      this.theWheel = new Winwheel({
        canvasId: 'canvas',
        pointerAngle: 309,
        rotationAngle,
        numSegments: segments.length,
        segments,
        textFontFamily: 'Arial',
        textFontSize: this.calculateFontSize(segments.length),
        textFontWeight: 'bold',
        textOrientation: 'horizontal',
        textAlignment: 'outer',
        textMargin: 10,
        textFillStyle: 'white',
        strokeStyle: null,
        lineWidth: 0,
        animation: {
          type: 'spinOngoing',
          duration: 1000,
          spins: 10,
          easing: 'Linear.easeNone',
        },
      })

      this.theWheel.startAnimation()
    },

    /**
     * Start real spin with winner selection
     */
    startRealSpin() {
      if (this.displayEntries.length === 0) return

      this.SET_SPINNING(true)

      // Select random winner from displayed entries
      const winnerIndex = Math.floor(Math.random() * this.displayEntries.length)
      const winner = this.displayEntries[winnerIndex]
      this.SET_WINNER(winner)
      this.winnerIndex = winnerIndex

      const segments = this.generateSegments()
      const segmentAngle = 360 / segments.length
      const stopAngle = segmentAngle * winnerIndex + segmentAngle / 2

      this.theWheel = new Winwheel({
        canvasId: 'canvas',
        pointerAngle: 309,
        rotationAngle: 0,
        numSegments: segments.length,
        segments,
        textFontFamily: 'Arial',
        textFontSize: this.calculateFontSize(segments.length),
        textFontWeight: 'bold',
        textOrientation: 'horizontal',
        textAlignment: 'outer',
        textMargin: 10,
        textFillStyle: 'white',
        strokeStyle: null,
        lineWidth: 0,
        animation: {
          type: 'spinToStop',
          duration: 10,
          spins: 7,
          easing: 'Power1.easeOut',
          stopAngle,
          callbackFinished: this.onSpinComplete,
          callbackAfter: this.onSegmentChange,
          callbackSound: this.playTickSound,
        },
      })

      this.theWheel.startAnimation()
    },

    /**
     * Generate segment configurations
     */
    generateSegments() {
      const entries = this.displayEntries
      const total = Math.min(entries.length, MAX_SEGMENTS)

      return entries.slice(0, total).map((entry, index) => {
        const color = this.getSegmentColor(index, total)
        return {
          fillStyle: color,
          text: this.truncateText(entry.name),
          fullText: entry.name,
        }
      })
    },

    /**
     * Get color for segment
     */
    getSegmentColor(index, total) {
      if (SEGMENT_COLORS[total]) {
        return SEGMENT_COLORS[total][index]
      }
      const hue = (index / total) * 360
      return `hsla(${hue}, 80%, 50%, 1)`
    },

    /**
     * Calculate font size based on segment count
     */
    calculateFontSize(count) {
      return TEXT_SIZE_BASE - Math.floor(count / 4)
    },

    /**
     * Truncate text to fit on wheel
     */
    truncateText(text) {
      const maxLen = MAX_TEXT_LENGTH - Math.floor(this.displayEntries.length / 4) * 1.125
      if (!text || text.length <= maxLen) return text
      return text.substring(0, maxLen - 3) + '...'
    },

    /**
     * Called when segment changes during spin
     */
    onSegmentChange(segment) {
      if (!segment) return

      this.SET_CURRENT_SEGMENT({
        style: segment.fillStyle,
        text: segment.fullText || segment.text,
      })
    },

    /**
     * Called when spin completes
     */
    onSpinComplete(segment) {
      this.SET_SPINNING(false)

      if (segment) {
        this.SET_CURRENT_SEGMENT({
          style: segment.fillStyle,
          text: segment.fullText || segment.text,
        })
      }

      this.SET_SHOW_WINNER(true)

      // Play celebration sound
      if (this.audioManager) {
        this.audioManager.playCelebration()
      }

      this.$emit('winner-selected', this.winner)
    },

    /**
     * Play tick sound during spin
     */
    playTickSound() {
      if (this.audioManager) {
        this.audioManager.playTick()
      }
    },
  },
}
</script>

<style scoped>
.wheel-canvas {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 512px;
  height: 512px;
}

/* White circular background - hidden on wide screens, shown on narrow */
.bg-spinner-wheel {
  display: none;
}

/* Wheel ring background SVG - hidden on wide screens, shown on narrow */
.wheel-ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 512px;
  height: 512px;
  pointer-events: none;
  display: none; /* Hidden by default on wide screens */
}

/* Star pointer - always visible with the wheel */
.wheel-pointer {
  display: block;
  position: absolute;
  top: 71px;
  left: 14%;
  transform: translateX(-50%);
  width: 70px;
  height: 70px;
  z-index: 10;
}

@media (max-width: 900px) {
  .wheel-canvas {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .bg-spinner-wheel {
    display: block;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1.07);
    width: 465px;
    height: 465px;
    background: white;
    border-radius: 50%;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  }

  .wheel-ring {
    display: none; /* Hide on narrow screens - using bg-spinner-wheel instead */
  }

  .wheel-pointer {
    /* Keep centered on narrow screens */
  }

  canvas {
    position: relative;
    top: auto;
    left: auto;
    transform: none;
  }
}

/* Smaller screens - scale wheel down to fit */
@media (max-width: 480px) {
  .wheel-canvas {
    transform: scale(0.65);
    transform-origin: center center;
  }
}

/* Spin button wrapper - white circle with border and 3D shadow */
.spin-btn-wrap {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 5rem;
  height: 5rem;
  border-radius: 100%;
  background: #fff;
  border: 3.2px solid #eff1f7;
  box-shadow: 0 7px 0 2px rgba(0, 0, 0, 0.13);
}

/* Canvas positioning */
canvas {
  position: absolute;
  top: 50%;
  left: 50%;
  /* translateZ(0) promotes the canvas to its own compositor layer so DOM
     shadows above/behind don't re-rasterize when canvas contents update. */
  transform: translate(-50%, -50%) translateZ(0);
  border-radius: 50%;
  will-change: contents;
  backface-visibility: hidden;
}

/* While the wheel is spinning, drop expensive shadows on adjacent layers
   so iOS Safari doesn't recomposite them on every canvas repaint. */
.wheel-canvas.is-spinning .spin-btn-wrap {
  box-shadow: none;
}
.wheel-canvas.is-spinning .bg-spinner-wheel {
  box-shadow: none;
}

.canvas-fallback {
  color: #ff5252;
  text-align: center;
  padding: 20px;
}
</style>
