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

      <!-- Test helpers: bulk-add random entries to exercise large wheels -->
      <div class="entries__bulk">
        <span class="entries__bulk-label">Add random:</span>
        <button
          type="button"
          class="entries__bulk-btn"
          :disabled="wheelSpinning"
          @click="addRandomEntries(50)"
        >+ 50</button>
        <button
          type="button"
          class="entries__bulk-btn"
          :disabled="wheelSpinning"
          @click="addRandomEntries(500)"
        >+ 500</button>
      </div>
    </div>

    <!-- Entry list -->
    <div class="flex entries-box __list">
      <ul class="w-full">
        <li
          v-for="(entry, index) in entries"
          :key="entry.id"
          class="w-full"
          :class="{ '--winner': winner && winner.id === entry.id }"
        >
          {{ entry.name }}
          <img
            v-if="!wheelSpinning"
            :src="removeEntryIcon"
            alt="remove entry"
            class="remove-entry"
            @click="removeEntry(index)"
          />
        </li>
      </ul>
      <p v-if="entries.length === 0">
        No entries yet. Add some above!
      </p>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import { gaTrackEvent, makeId } from '../../utils/helpers'
import removeEntryIcon from '../../assets/icons/3e6ac42284aed77a63a34dc0f0b801dc.svg'

export default {
  name: 'SpinnerWheelEntries',

  data() {
    return {
      newEntry: '',
      limitEntryLength: 2500,
      removeEntryIcon,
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

    addRandomEntries(count) {
      if (this.wheelSpinning) return

      const adjectives = [
        'Swift', 'Brave', 'Lucky', 'Silent', 'Mighty', 'Wild', 'Cosmic', 'Iron',
        'Hidden', 'Shiny', 'Crimson', 'Golden', 'Frosty', 'Rapid', 'Calm',
        'Eager', 'Fuzzy', 'Bold', 'Quiet', 'Jolly',
      ]
      const nouns = [
        'Tiger', 'Falcon', 'Otter', 'Comet', 'Panda', 'Wolf', 'Dragon', 'Robot',
        'Phoenix', 'Knight', 'Ninja', 'Pirate', 'Wizard', 'Captain', 'Ranger',
        'Hunter', 'Scholar', 'Pilot', 'Sailor', 'Bard',
      ]
      const start = this.entries.length + 1
      const newEntries = new Array(count)
      for (let i = 0; i < count; i++) {
        const adj = adjectives[Math.floor(Math.random() * adjectives.length)]
        const noun = nouns[Math.floor(Math.random() * nouns.length)]
        newEntries[i] = {
          id: makeId(),
          name: `${adj} ${noun} ${start + i}`,
        }
      }
      this.$store.commit('wheel/ADD_ENTRIES', newEntries)

      gaTrackEvent(
        'Spinner Wheel Page',
        'Spinner Wheel > Add random entries > Success',
        `${count} entries`
      )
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

.entries__bulk {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
}

.entries__bulk-label {
  font-size: 12px;
  color: #999;
}

.entries__bulk-btn {
  padding: 3px 10px;
  background: transparent;
  color: #348EF6;
  border: 1px solid #c9dffb;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}

.entries__bulk-btn:hover:not(:disabled) {
  background: #348EF6;
  color: #fff;
  border-color: #348EF6;
}

.entries__bulk-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.entries.--dark .entries__bulk-label {
  color: #bbb;
}

.entries.--dark .entries__bulk-btn {
  color: #6fb1ff;
  border-color: #3d5a7a;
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

/* Utility classes */
.w-full {
  width: 100%;
}

.flex {
  display: flex;
}

/* Entry list - matching archive design */
.entries-box.__list {
  overflow-y: auto;
  max-width: 100%;
  max-height: 200px;
  flex: 1;
  flex-direction: column;
}

.entries-box.__list p {
  margin-top: 20px;
  font-size: 14px;
  color: #999;
  text-align: center;
}

.entries-box.__list ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.entries-box.__list ul li {
  font-size: 14px;
  padding: 6px 10px;
  border-radius: 4px;
  position: relative;
}

.entries-box.__list ul li:nth-child(odd) {
  background: rgba(211, 215, 225, 0.3);
}

.entries.--dark .entries-box.__list ul li:nth-child(odd) {
  background: rgba(255, 255, 255, 0.1);
}

.entries-box.__list ul li.--winner {
  background: #e8f5e9;
  border: 2px solid #4caf50;
}

.entries.--dark .entries-box.__list ul li.--winner {
  background: #1b5e20;
  border-color: #4caf50;
}

.entries-box.__list ul li .remove-entry {
  color: #afafaf;
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: none;
  cursor: pointer;
  width: 12px;
  height: auto;
}

.entries-box.__list ul li:hover .remove-entry {
  display: block;
}

.entries-box.__list ul li .remove-entry:hover {
  opacity: 0.6;
}
</style>
