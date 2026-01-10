<template>
  <div class="entries" :class="`--${variant}`">
    <!-- Header with entry count -->
    <div class="entries__header">
      <span class="entries__title">Entries</span>
      <span class="entries__count">{{ entries.length }}</span>
    </div>

    <!-- Input for new entries -->
    <div class="entries__input-wrapper">
      <div class="entries__input">
        <div class="entries__input-container">
          <input
            v-model="newEntry"
            type="text"
            class="entries__input-field"
            placeholder="entry1, entry2, ..."
            :disabled="wheelSpinning"
            @keyup.enter="submitNewEntry"
            @keyup="onKeyUpEntryInput"
          />
          <span class="entries__input-limit">{{ remainingChars }}</span>
        </div>
        <button
          class="entries__add-btn"
          :disabled="wheelSpinning || !newEntry.trim()"
          @click="submitNewEntry"
        >
          Add
        </button>
      </div>
      <p class="entries__input-hint">Enter entries separated by a comma</p>
    </div>

    <!-- Entry list -->
    <div class="entries__list">
      <div class="entries__list-inner">
        <div
          v-for="(entry, index) in entries"
          :key="entry.id"
          class="entries__item"
          :class="{ '--winner': winner && winner.id === entry.id }"
        >
          <span class="entries__item-text">{{ entry.name }}</span>
          <button
            class="entries__remove-btn"
            :disabled="wheelSpinning"
            @click="removeEntry(index)"
            title="Remove entry"
          >
            &times;
          </button>
        </div>

        <div v-if="entries.length === 0" class="entries__empty">
          No entries yet. Add some above!
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import { gaTrackEvent, makeId } from '../../utils/helpers'

export default {
  name: 'SpinnerWheelEntries',

  data() {
    return {
      newEntry: '',
      limitEntryLength: 2500,
    }
  },

  computed: {
    ...mapState('wheel', ['entries', 'variant', 'winner', 'wheelSpinning']),

    remainingChars() {
      return this.limitEntryLength - this.newEntry.length
    },
  },

  methods: {
    ...mapActions('wheel', ['addEntriesFromInput', 'removeEntry']),

    async submitNewEntry() {
      if (!this.newEntry.trim() || this.wheelSpinning) return

      // Parse comma-separated entries
      const newEntries = this.newEntry
        .split(',')
        .map((name) => name.trim())
        .filter((name) => name.length > 0)
        .map((name) => ({
          id: makeId(),
          name,
        }))

      if (newEntries.length > 0) {
        // Add entries to store
        this.$store.commit('wheel/ADD_ENTRIES', newEntries)

        // Track GA event
        gaTrackEvent(
          'Spinner Wheel Page',
          'Spinner Wheel > Add new entry > Success',
          `${newEntries.length} entries`
        )
      }

      // Clear input
      this.newEntry = ''
    },

    async clickRemoveEntry(index) {
      if (this.wheelSpinning) return

      // Clear winner and current selection
      this.$store.commit('wheel/SET_WINNER', null)
      this.$store.commit('wheel/SET_CURRENT_SEGMENT', { style: '', text: '' })

      // Remove entry
      this.$store.commit('wheel/REMOVE_ENTRY', index)

      // Track GA event
      gaTrackEvent('Spinner Wheel Page', 'Spinner Wheel > Remove entry > Success')
    },

    onKeyUpEntryInput() {
      // Truncate if too long
      if (this.newEntry.length > this.limitEntryLength) {
        this.newEntry = this.newEntry.substring(0, this.limitEntryLength)
      }
    },
  },
}
</script>

<style scoped>
.entries {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}

.entries.--dark {
  color: #ffffff;
}

.entries__header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.entries__title {
  font-weight: 600;
  font-size: 15px;
  color: #333;
}

.entries__count {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  background: #E8EAEF;
  color: #6B7280;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 600;
}

.entries__input-wrapper {
  margin-bottom: 12px;
}

.entries__input {
  display: flex;
  align-items: center;
  gap: 8px;
}

.entries__input-container {
  position: relative;
  flex: 1;
}

.entries__input-hint {
  margin-top: 6px;
  font-size: 13px;
  color: #999;
}

.entries__input-limit {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 12px;
  color: #bbb;
  pointer-events: none;
}

.entries__input-field {
  width: 100%;
  padding: 10px 50px 10px 14px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  background: white;
}

.entries__input-field::placeholder {
  color: #aaa;
  font-size: 13px;
}

.entries__input-field:focus {
  border-color: #348EF6;
}

.entries.--dark .entries__input-field {
  background: #3d3d3d;
  border-color: #555;
  color: #fff;
}

.entries__input-field:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.entries__add-btn {
  padding: 6px 12px;
  background-color: #348EF6;
  color: #f5f5f5;
  border: none;
  border-radius: 9999px;
  font-weight: 700;
  font-size: 14px;
  min-width: 3rem;
  cursor: pointer;
  transition: all 0.1s ease;
  box-shadow: 0 4px 0px #257adc;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.entries__add-btn:hover:not(:disabled) {
  background-color: #2d8af0;
}

.entries__add-btn:active:not(:disabled) {
  transform: translateY(2px);
  box-shadow: 0 2px 0px #257adc;
}

.entries__add-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.entries__list {
  flex: 1;
  overflow: hidden;
  position: relative;
}

.entries__list-inner {
  height: 100%;
  overflow-y: auto;
  padding: 12px 20px;
}

.entries__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  margin-bottom: 8px;
  background: #f8f9fa;
  border-radius: 8px;
  transition: all 0.2s;
}

.entries.--dark .entries__item {
  background: #3d3d3d;
}

.entries__item.--winner {
  background: #e8f5e9;
  border: 2px solid #4caf50;
}

.entries.--dark .entries__item.--winner {
  background: #1b5e20;
  border-color: #4caf50;
}

.entries__item-text {
  flex: 1;
  word-break: break-word;
  font-size: 14px;
}

.entries__remove-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-left: 12px;
  background: transparent;
  border: none;
  border-radius: 50%;
  color: #999;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.2s;
}

.entries__remove-btn:hover:not(:disabled) {
  background: #ff5252;
  color: white;
}

.entries__remove-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.entries__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100px;
  color: #999;
  font-size: 14px;
  text-align: center;
}
</style>
