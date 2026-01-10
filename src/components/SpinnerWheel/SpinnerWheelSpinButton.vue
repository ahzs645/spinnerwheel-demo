<template>
  <button
    class="spinner-wheel-spin-button"
    type="button"
    :disabled="disabled"
    @click="handleClick"
  >
    <svg
      class="play-icon"
      width="24"
      height="24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M19.669 10.385L6.199 2.257c-1.094-.66-2.77-.02-2.77 1.613v16.253c0 1.465 1.557 2.348 2.77 1.613l13.47-8.124c1.201-.723 1.205-2.504 0-3.227z"
        fill="white"
      />
    </svg>
  </button>
</template>

<script>
import { gaTrackEvent } from '../../utils/helpers'

export default {
  name: 'SpinnerWheelSpinButton',

  props: {
    /**
     * Icon size in pixels
     */
    iconSize: {
      type: Number,
      default: 15,
    },

    /**
     * Whether the button is disabled
     */
    disabled: {
      type: Boolean,
      default: false,
    },
  },

  methods: {
    handleClick(event) {
      if (this.disabled) return

      this.$emit('spin', event)
      gaTrackEvent('Spinner Wheel Page', 'Spinner Wheel > Start Spin > Success')
    },
  },
}
</script>

<style scoped>
.spinner-wheel-spin-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.75rem;
  height: 58px;
  min-width: 0;
  padding: 0;
  border-radius: 9999px;
  border: none;
  background-color: #348EF6;
  color: white;
  cursor: pointer;
  transition: all 0.1s ease;
  box-shadow: 0 4px 0px #257adc;
  margin-top: -4px;
  z-index: 20;
}

.spinner-wheel-spin-button:hover:not(:disabled) {
  background-color: #2d8af0;
}

.spinner-wheel-spin-button:active:not(:disabled) {
  height: 60px;
  margin-top: -5px;
  transform: translateY(2px);
  box-shadow: 0 2px 0px #257adc;
}

.spinner-wheel-spin-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.play-icon {
  margin-left: 2px; /* Visual centering for play icon */
}
</style>
