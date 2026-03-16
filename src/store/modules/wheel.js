/**
 * Wheel Vuex module for managing spinner wheel state
 */

import { parseEntriesFromUrl, makeId } from '../../utils/helpers'
import { DEFAULT_ENTRIES } from '../../utils/colors'

const state = {
  // Array of entries: { id: string, name: string }
  entries: [],

  // Theme variant: 'white' | 'dark'
  variant: 'white',

  // Whether the wheel is currently spinning
  wheelSpinning: false,

  // Current winner object or null
  winner: null,

  // Current segment being pointed at
  currentSegment: {
    style: '',
    text: '',
  },

  // Whether to show the winner popup
  showWinner: false,
}

const getters = {
  /**
   * Get all entries
   */
  entries: (state) => state.entries,

  /**
   * Get entry count
   */
  entryCount: (state) => state.entries.length,

  /**
   * Check if wheel is spinning
   */
  isSpinning: (state) => state.wheelSpinning,

  /**
   * Get current winner
   */
  winner: (state) => state.winner,

  /**
   * Get current segment info
   */
  currentSegment: (state) => state.currentSegment,

  /**
   * Check if winner popup should be shown
   */
  showWinner: (state) => state.showWinner,

  /**
   * Get theme variant
   */
  variant: (state) => state.variant,

  /**
   * Get current style (color)
   */
  currentStyle: (state) => state.currentSegment.style,

  /**
   * Get current text
   */
  currentText: (state) => state.currentSegment.text,

  /**
   * Get entry names as array
   */
  entryNames: (state) => state.entries.map((e) => e.name),

  /**
   * Check if there are entries
   */
  hasEntries: (state) => state.entries.length > 0,
}

const mutations = {
  /**
   * Set all entries
   */
  SET_ENTRIES(state, entries) {
    state.entries = entries
  },

  /**
   * Add a single entry
   */
  ADD_ENTRY(state, entry) {
    state.entries.push(entry)
  },

  /**
   * Add multiple entries
   */
  ADD_ENTRIES(state, entries) {
    state.entries = state.entries.concat(entries)
  },

  /**
   * Remove an entry by index
   */
  REMOVE_ENTRY(state, index) {
    state.entries.splice(index, 1)
  },

  /**
   * Clear all entries
   */
  CLEAR_ENTRIES(state) {
    state.entries = []
  },

  /**
   * Set spinning state
   */
  SET_SPINNING(state, value) {
    state.wheelSpinning = value
  },

  /**
   * Set the winner
   */
  SET_WINNER(state, winner) {
    state.winner = winner
  },

  /**
   * Set current segment info
   */
  SET_CURRENT_SEGMENT(state, { style, text }) {
    state.currentSegment.style = style || ''
    state.currentSegment.text = text || ''
  },

  /**
   * Set show winner state
   */
  SET_SHOW_WINNER(state, value) {
    state.showWinner = value
  },

  /**
   * Set theme variant
   */
  SET_VARIANT(state, variant) {
    state.variant = variant
  },

  /**
   * Reset all state
   */
  RESET(state) {
    state.entries = []
    state.wheelSpinning = false
    state.winner = null
    state.currentSegment = { style: '', text: '' }
    state.showWinner = false
  },
}

const actions = {
  /**
   * Initialize store from URL parameters
   * Supports both compressed (?s=...) and pipe-separated (?entries=...) formats
   */
  async initFromUrl({ commit }) {
    const entries = await parseEntriesFromUrl()

    if (entries.length > 0) {
      commit('SET_ENTRIES', entries)
    }
  },

  /**
   * Add entries from comma-separated input
   */
  addEntriesFromInput({ commit }, input) {
    if (!input) return

    const entries = input
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name.length > 0)
      .map((name) => ({
        id: makeId(),
        name,
      }))

    if (entries.length > 0) {
      commit('ADD_ENTRIES', entries)
    }
  },

  /**
   * Remove entry at index
   */
  removeEntry({ commit, state }, index) {
    if (state.wheelSpinning) return

    commit('SET_WINNER', null)
    commit('SET_CURRENT_SEGMENT', { style: '', text: '' })
    commit('REMOVE_ENTRY', index)
  },

  /**
   * Reset all data
   */
  resetData({ commit }) {
    commit('CLEAR_ENTRIES')
    commit('SET_WINNER', null)
    commit('SET_CURRENT_SEGMENT', { style: '', text: '' })
    commit('SET_SHOW_WINNER', false)
  },

  /**
   * Start spinning the wheel
   */
  startSpin({ commit, state }) {
    if (state.wheelSpinning || state.entries.length === 0) return false

    commit('SET_SPINNING', true)
    return true
  },

  /**
   * Stop spinning and set winner
   */
  stopSpin({ commit }, winner) {
    commit('SET_SPINNING', false)
    commit('SET_WINNER', winner)
    commit('SET_SHOW_WINNER', true)
  },

  /**
   * Update current segment
   */
  updateCurrentSegment({ commit }, { style, text }) {
    commit('SET_CURRENT_SEGMENT', { style, text })
  },

  /**
   * Close winner popup
   */
  closeWinnerPopup({ commit }) {
    commit('SET_SHOW_WINNER', false)
  },

  /**
   * Load default entries
   */
  loadDefaultEntries({ commit }) {
    const entries = DEFAULT_ENTRIES.map((e) => ({
      id: makeId(),
      name: e.name,
    }))
    commit('SET_ENTRIES', entries)
  },
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions,
}
