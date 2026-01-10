<template>
  <div id="aha-spinner-wheel" :class="`--${variant}`">
    <!-- Confetti canvas for celebrations -->
    <canvas id="firework-canvas"></canvas>

    <!-- Action menu -->
    <nav v-if="showAction" class="nav-action">
      <ul class="action-list">
        <li>
          <button class="action-btn" @click="openConfirmNewData">
            New
          </button>
        </li>
        <li>
          <button class="action-btn" :disabled="isLoading" @click="save">
            {{ isLoading ? 'Saving...' : 'Save' }}
          </button>
        </li>
        <li>
          <button class="action-btn" @click="openShare">
            Share
          </button>
        </li>
      </ul>
    </nav>

    <!-- Main content - table layout like original -->
    <div class="main-container">
      <!-- Spinner wheel table with SVG background -->
      <div class="spinner-wheel-table">
        <!-- SVG background shape connecting entries to wheel -->
        <svg
          class="spinner-wheel-table__bg"
          width="800"
          height="512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 502 322"
        >
          <!-- Outer shadow shape -->
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M341 322c88.918 0 161-72.082 161-161S429.918 0 341 0c-43.868 0-83.638 17.545-112.677 46H15C6.716 46 0 52.716 0 61v201c0 8.284 6.716 15 15 15h214.353c28.945 27.866 68.295 45 111.647 45z"
            fill="#EFF1F7"
            fill-opacity=".5"
          />
          <!-- Inner white shape -->
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M494 161c0 84.5-68.5 153-153 153-42.345 0-80.672-17.202-108.374-45H14a6 6 0 01-6-6V96a6 6 0 016-6h191.436C231.02 41.252 282.127 8 341 8c84.5 0 153 68.5 153 153z"
            fill="#fff"
            fill-opacity=".8"
          />
        </svg>

        <!-- Label with pointer (separate for responsive ordering) -->
        <div class="spinner-wheel-table__label">
          <SpinnerWheelLabel
            :text="currentText"
            :background-color="currentStyle"
            :show-winner="showWinner"
            :variant="variant"
          />
          <img
            src="/pointer-star.svg"
            alt="pointer"
            class="label-pointer"
          />
        </div>

        <!-- Wheel section (positioned over circular part of SVG) -->
        <div class="spinner-wheel-table__wheel">
          <SpinnerWheel @winner-selected="onWinnerSelected" />
        </div>

        <!-- Entries section (positioned over rectangular part of SVG) -->
        <div class="spinner-wheel-table__entries">
          <!-- Entries list -->
          <SpinnerWheelEntries class="spinner-wheel-table__list" />
        </div>
      </div>

      <!-- Winner popup -->
      <SpinnerWheelWinnerPopup
        :text="currentText"
        :background-color="currentStyle"
        :variant="variant"
      />
    </div>

    <!-- Modals -->
    <ShareModal :show="showModalShare" @close="showModalShare = false" />

    <ConfirmModal
      :show="showConfirmNewData"
      title="Create New Wheel"
      message="This will clear all current entries. Are you sure you want to continue?"
      confirm-text="Yes, Clear All"
      variant="danger"
      @confirm="resetData"
      @close="showConfirmNewData = false"
    />
  </div>
</template>

<script>
import { mapState, mapActions, mapMutations } from 'vuex'
import { getParamValue, gaTrackEvent } from './utils/helpers'
import {
  SpinnerWheel,
  SpinnerWheelLabel,
  SpinnerWheelEntries,
  SpinnerWheelWinnerPopup,
} from './components/SpinnerWheel'
import { ShareModal, ConfirmModal } from './components/Modal'

export default {
  name: 'App',

  components: {
    SpinnerWheel,
    SpinnerWheelLabel,
    SpinnerWheelEntries,
    SpinnerWheelWinnerPopup,
    ShareModal,
    ConfirmModal,
  },

  data() {
    return {
      showAction: false,
      showModalShare: false,
      showConfirmNewData: false,
      isLoading: false,
    }
  },

  computed: {
    ...mapState('wheel', [
      'variant',
      'showWinner',
      'currentSegment',
    ]),

    currentStyle() {
      return this.currentSegment.style
    },

    currentText() {
      return this.currentSegment.text
    },
  },

  created() {
    // Check for action parameter in URL
    const actionParam = getParamValue('action')
    this.showAction = actionParam === 'true'

    // Initialize entries from URL
    this.$store.dispatch('wheel/initFromUrl')
  },

  methods: {
    ...mapActions('wheel', ['resetData']),
    ...mapMutations('wheel', ['SET_SHOW_WINNER']),

    openConfirmNewData() {
      this.showConfirmNewData = true
    },

    openShare() {
      this.showModalShare = true
    },

    async save() {
      this.isLoading = true

      try {
        // Get entries for saving
        const entries = this.$store.state.wheel.entries.map((e) => e.name)

        // Post message to parent (for iframe embedding)
        if (window.parent !== window) {
          window.parent.postMessage(
            {
              type: 'SPINNER_WHEEL_SAVE',
              entries,
            },
            '*'
          )
        }

        gaTrackEvent('Spinner Wheel Page', 'Spinner Wheel > Save > Success')
      } catch (error) {
        console.error('Save failed:', error)
        gaTrackEvent('Spinner Wheel Page', 'Spinner Wheel > Save > Failed')
      } finally {
        this.isLoading = false
      }
    },

    onWinnerSelected(winner) {
      gaTrackEvent('Spinner Wheel Page', 'Spinner Wheel > Winner Selected', winner?.name)
    },
  },
}
</script>

<style>
/* Global styles */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Nunito', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: #f5f7fa;
}

#aha-spinner-wheel {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
}

#firework-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1000;
}

/* Action menu */
.nav-action {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 100;
}

.action-list {
  display: flex;
  gap: 12px;
  list-style: none;
}

.action-btn {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.action-btn:hover:not(:disabled) {
  background: white;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.action-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Main container */
.main-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 40px;
}

/* Spinner wheel table - the connected layout */
.spinner-wheel-table {
  position: relative;
  width: 800px;
  height: 512px;
}

/* SVG background - the table shape */
.spinner-wheel-table__bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* Wheel positioned over circular part (right side) - overlaps with white SVG */
.spinner-wheel-table__wheel {
  position: absolute;
  top: 50%;
  right: 5px;
  transform: translateY(-50%);
}

/* Label positioned at top of rectangular part */
.spinner-wheel-table__label {
  position: absolute;
  top: 72px;
  left: 12px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 70px;
  z-index: 3;
}

.label-pointer {
  width: 70px;
  height: 70px;
  margin-left: 24px;
  margin-top: 0px;
  flex-shrink: 0;
}

/* Entries section positioned over rectangular part (left side) */
.spinner-wheel-table__entries {
  position: absolute;
  top: 150px;
  left: 28px;
  width: 280px;
  height: 270px;
  display: flex;
  flex-direction: column;
  padding-left: 0;
  padding-right: 10px;
  padding-bottom: 15px;
  z-index: 2;
  overflow: visible;
}

.spinner-wheel-table__list {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

/* Responsive - vertical layout on narrow screens */
@media (max-width: 900px) {
  .main-container {
    padding: 20px;
  }

  .spinner-wheel-table {
    width: 100%;
    max-width: 465px;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  /* Hide SVG table background on narrow screens */
  .spinner-wheel-table__bg {
    display: none;
  }

  /* Label - first (order 1) */
  .spinner-wheel-table__label {
    position: relative;
    top: auto;
    left: auto;
    justify-content: center;
    width: 100%;
    max-width: 465px;
    margin-bottom: 20px;
    order: 1;
  }

  /* Hide pointer beside label on narrow screens */
  .label-pointer {
    display: none;
  }

  /* Wheel section - second (order 2) */
  .spinner-wheel-table__wheel {
    position: relative;
    top: auto;
    right: auto;
    transform: none;
    margin-bottom: 20px;
    order: 2;
  }

  /* Entries section - third (order 3) */
  .spinner-wheel-table__entries {
    position: relative;
    top: auto;
    left: auto;
    width: 100%;
    max-width: 465px;
    height: auto;
    padding: 10px;
    order: 3;
  }
}
</style>
