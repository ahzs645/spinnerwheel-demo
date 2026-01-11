/**
 * Vuex plugin to sync wheel entries with URL state
 * Allows sharing wheels via URL without a database
 */

import { updateUrlWithEntries, debounce, getParamValue } from '../../utils/helpers'

/**
 * Creates a Vuex plugin that syncs entries to URL
 * Uses debouncing to avoid excessive URL updates
 */
export function createUrlSyncPlugin() {
  // Debounce URL updates to avoid hammering the History API
  const debouncedUrlUpdate = debounce(updateUrlWithEntries, 300)

  return (store) => {
    // Check if we're loading entries from URL - supports both compressed and legacy formats
    const urlHasEntries = !!getParamValue('s') || !!getParamValue('entries')
    let skipNextSetEntries = urlHasEntries

    // Subscribe to mutations
    store.subscribe((mutation, state) => {
      // Only sync entry-related mutations
      const entryMutations = [
        'wheel/SET_ENTRIES',
        'wheel/ADD_ENTRY',
        'wheel/ADD_ENTRIES',
        'wheel/REMOVE_ENTRY',
        'wheel/CLEAR_ENTRIES',
        'wheel/RESET',
      ]

      if (entryMutations.includes(mutation.type)) {
        // Skip only the first SET_ENTRIES if loading from URL (to avoid overwriting URL on init)
        if (skipNextSetEntries && mutation.type === 'wheel/SET_ENTRIES') {
          skipNextSetEntries = false
          return
        }

        // Update URL with current entries
        debouncedUrlUpdate(state.wheel.entries)
      }
    })
  }
}

export default createUrlSyncPlugin
