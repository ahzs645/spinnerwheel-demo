<template>
  <div
    class="spinner-wheel-label"
    :class="[
      `--${variant}`,
      { '--has-text': !!text, '--winning': showWinner }
    ]"
    :style="labelStyle"
  >
    <span v-if="text" class="spinner-wheel-label__text">
      {{ text }}
    </span>
    <span v-else class="spinner-wheel-label__prompt">
      Press &#9658; to spin the wheel
    </span>
  </div>
</template>

<script>
export default {
  name: 'SpinnerWheelLabel',

  props: {
    /**
     * Text to display
     */
    text: {
      type: String,
      default: '',
    },

    /**
     * Background color of the label
     */
    backgroundColor: {
      type: String,
      default: '',
    },

    /**
     * Whether the winner popup is showing
     */
    showWinner: {
      type: Boolean,
      default: false,
    },

    /**
     * Theme variant: 'white' or 'dark'
     */
    variant: {
      type: String,
      default: 'white',
      validator: (value) => ['white', 'dark'].includes(value),
    },
  },

  computed: {
    labelStyle() {
      if (!this.backgroundColor) return {}

      return {
        backgroundColor: this.backgroundColor,
        boxShadow: `0 4px 20px ${this.backgroundColor}40`,
      }
    },
  },
}
</script>

<style scoped>
.spinner-wheel-label {
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: 312px;
  width: 100%;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight: 700;
  font-size: 20px;
  text-align: center;
  transition: all 0.3s ease;
  overflow: visible;
}

/* Theme variants - default/initial state (no text) */
.spinner-wheel-label.--white {
  background-color: #ffffff;
  border: 1.5px solid #EFF1F7;
  color: #B4BCCF;
}

.spinner-wheel-label.--dark {
  background-color: rgba(10, 10, 10, 0.4);
  color: #afafaf;
}

/* Has text state (segment selected) */
.spinner-wheel-label.--has-text {
  color: white;
  border: none;
}

.spinner-wheel-label.--white.--has-text {
  background-color: #348EF6;
}

/* Winning state */
.spinner-wheel-label.--winning {
  animation: pulse 0.5s ease-in-out;
}

.spinner-wheel-label__text {
  word-break: break-word;
  max-width: 100%;
  padding: 0 1rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.spinner-wheel-label__prompt {
  font-weight: 700;
  font-size: 20px;
  white-space: nowrap;
}

@media (max-width: 480px) {
  .spinner-wheel-label {
    font-size: 1rem;
    line-height: 1.5rem;
    padding: 0.25rem 0.75rem;
  }

  .spinner-wheel-label__prompt {
    font-size: 1rem;
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.02);
  }
}
</style>
