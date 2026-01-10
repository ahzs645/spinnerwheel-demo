<template>
  <transition name="popup">
    <div v-if="show" class="winner-popup" @click="close">
      <div class="winner-popup__backdrop"></div>

      <div
        class="winner-popup__content"
        :style="contentStyle"
        @click.stop
      >
        <!-- Close button -->
        <button class="winner-popup__close" @click="close">
          &times;
        </button>

        <!-- Winner title -->
        <div class="winner-popup__title">Winner!</div>

        <!-- Winner name with label styling -->
        <SpinnerWheelLabel
          :text="text"
          :background-color="backgroundColor"
          :show-winner="true"
          :variant="variant"
          class="winner-popup__label"
        />

        <!-- Confetti canvas -->
        <canvas ref="confetti" class="winner-popup__confetti"></canvas>
      </div>
    </div>
  </transition>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import confetti from 'canvas-confetti'
import SpinnerWheelLabel from './SpinnerWheelLabel.vue'
import { CONFETTI_COLORS } from '../../utils/colors'

const AUTO_CLOSE_DELAY = 5000

export default {
  name: 'SpinnerWheelWinnerPopup',

  components: {
    SpinnerWheelLabel,
  },

  props: {
    /**
     * Winner text to display
     */
    text: {
      type: String,
      default: '',
    },

    /**
     * Background color of the winner segment
     */
    backgroundColor: {
      type: String,
      default: '',
    },

    /**
     * Theme variant
     */
    variant: {
      type: String,
      default: 'white',
    },
  },

  data() {
    return {
      confettiInstance: null,
      autoCloseTimeout: null,
      animationFrame: null,
    }
  },

  computed: {
    ...mapState('wheel', ['showWinner']),

    show() {
      return this.showWinner
    },

    contentStyle() {
      if (!this.backgroundColor) return {}

      return {
        boxShadow: `0 20px 60px ${this.backgroundColor}60`,
      }
    },
  },

  watch: {
    show: {
      handler(newVal) {
        if (newVal) {
          this.$nextTick(() => {
            this.startCelebration()
            this.startAutoClose()
          })
        } else {
          this.stopCelebration()
          this.clearAutoClose()
        }
      },
      immediate: true,
    },
  },

  beforeDestroy() {
    this.stopCelebration()
    this.clearAutoClose()
  },

  methods: {
    ...mapMutations('wheel', ['SET_SHOW_WINNER']),

    /**
     * Close the popup
     */
    close() {
      this.SET_SHOW_WINNER(false)
      this.$emit('close')
    },

    /**
     * Start confetti celebration
     */
    startCelebration() {
      if (!this.$refs.confetti) return

      // Initialize confetti on the canvas
      this.confettiInstance = confetti.create(this.$refs.confetti, {
        resize: true,
        useWorker: true,
      })

      // Fire confetti bursts
      this.fireConfetti()
    },

    /**
     * Fire confetti animation
     */
    fireConfetti() {
      let burstCount = 0
      const maxBursts = 4
      let lastBurstTime = 0
      const burstInterval = 250

      const animate = (timestamp) => {
        if (burstCount >= maxBursts) return

        if (timestamp - lastBurstTime > burstInterval) {
          lastBurstTime = timestamp
          burstCount++

          if (this.confettiInstance) {
            this.confettiInstance({
              particleCount: 80,
              spread: 360,
              startVelocity: 5,
              decay: 0.98,
              ticks: 200,
              shapes: ['circle'],
              colors: CONFETTI_COLORS,
              origin: {
                x: Math.random(),
                y: Math.random() - 0.3,
              },
            })
          }
        }

        this.animationFrame = requestAnimationFrame(animate)
      }

      this.animationFrame = requestAnimationFrame(animate)
    },

    /**
     * Stop confetti celebration
     */
    stopCelebration() {
      if (this.animationFrame) {
        cancelAnimationFrame(this.animationFrame)
        this.animationFrame = null
      }

      if (this.confettiInstance) {
        this.confettiInstance.reset()
        this.confettiInstance = null
      }
    },

    /**
     * Start auto-close timer
     */
    startAutoClose() {
      this.clearAutoClose()
      this.autoCloseTimeout = setTimeout(() => {
        this.close()
      }, AUTO_CLOSE_DELAY)
    },

    /**
     * Clear auto-close timer
     */
    clearAutoClose() {
      if (this.autoCloseTimeout) {
        clearTimeout(this.autoCloseTimeout)
        this.autoCloseTimeout = null
      }
    },
  },
}
</script>

<style scoped>
.winner-popup {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.winner-popup__backdrop {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
}

.winner-popup__content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 60px;
  background: white;
  border-radius: 20px;
  animation: bounceIn 0.5s ease;
  max-width: 90%;
}

.winner-popup__close {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: 50%;
  font-size: 24px;
  color: #999;
  cursor: pointer;
  transition: all 0.2s;
}

.winner-popup__close:hover {
  background: #f5f5f5;
  color: #333;
}

.winner-popup__title {
  font-size: 32px;
  font-weight: 700;
  color: #333;
  margin-bottom: 20px;
}

.winner-popup__label {
  min-width: 200px;
  font-size: 24px;
  padding: 20px 40px;
}

.winner-popup__confetti {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1001;
}

/* Transitions */
.popup-enter-active {
  animation: fadeIn 0.3s ease;
}

.popup-leave-active {
  animation: fadeOut 0.3s ease;
}

@keyframes bounceIn {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fadeOut {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
</style>
