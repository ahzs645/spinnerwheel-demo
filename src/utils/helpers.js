/**
 * Utility helper functions for the Spinner Wheel
 */

import pako from 'pako'

/**
 * Format a number with locale-specific formatting
 * @param {number} value - Number to format
 * @returns {string} Formatted number string
 */
export function formatNumber(value) {
  if (!value) return '0'
  return parseFloat(value).toLocaleString('en')
}

/**
 * Generate a random integer within a range
 * @param {number} min - Minimum value (inclusive)
 * @param {number} max - Maximum value (inclusive)
 * @returns {number} Random integer
 */
export function randomIntFromInterval(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min)
}

/**
 * Generate a random alphanumeric ID
 * @param {number} length - Length of the ID (default: 5)
 * @returns {string} Random ID string
 */
export function makeId(length = 5) {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return result
}

/**
 * Get a URL query parameter value
 * @param {string} param - Parameter name
 * @param {string} url - URL to parse (default: current URL)
 * @returns {string|null} Parameter value or null
 */
export function getParamValue(param, url) {
  if (!url) {
    url = window.location.href
  }

  const escapedParam = param.replace(/[[\]]/g, '\\$&')
  const regex = new RegExp(`[?&]${escapedParam}(=([^&#]*)|&|#|$)`)
  const results = regex.exec(url)

  if (!results) return null
  if (!results[2]) return ''

  return decodeURIComponent(results[2].replace(/\+/g, ' '))
}

/**
 * Send a Google Analytics event
 * @param {string} category - Event category
 * @param {string} action - Event action
 * @param {string} label - Event label
 */
export function gaTrackEvent(category = '', action = '', label = '') {
  if (window.ga) {
    window.ga('send', 'event', category, action, label)
  }
}

/**
 * Debounce a function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Throttle a function
 * @param {Function} func - Function to throttle
 * @param {number} limit - Limit time in milliseconds
 * @returns {Function} Throttled function
 */
export function throttle(func, limit) {
  let inThrottle
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => {
        inThrottle = false
      }, limit)
    }
  }
}

/**
 * Parse entries from a pipe-separated string
 * @param {string} entriesString - Pipe-separated entries
 * @returns {Array} Array of entry objects
 */
export function parseEntriesFromString(entriesString) {
  if (!entriesString) return []

  return entriesString.split('|').map((name, index) => ({
    id: makeId(),
    name: name.trim(),
  }))
}

/**
 * Parse comma-separated input into entries
 * @param {string} input - Comma-separated input
 * @returns {Array} Array of entry objects
 */
export function parseCommaInput(input) {
  if (!input) return []

  return input
    .split(',')
    .map((name) => name.trim())
    .filter((name) => name.length > 0)
    .map((name) => ({
      id: makeId(),
      name,
    }))
}

/**
 * Serialize entries to a URL-safe string (legacy pipe format)
 * @param {Array} entries - Array of entry objects with name property
 * @returns {string} Pipe-separated, URL-encoded string
 */
export function serializeEntriesToUrl(entries) {
  if (!entries || entries.length === 0) return ''
  return entries.map((e) => e.name).join('|')
}

/**
 * Compress and base64-encode entry names for compact URL sharing
 * @param {Array} entries - Array of entry objects with name property
 * @returns {string} Compressed, base64-encoded string
 */
export function compressEntries(entries) {
  if (!entries || entries.length === 0) return ''

  try {
    // Extract just the names as a simple array
    const names = entries.map((e) => e.name)
    const jsonString = JSON.stringify(names)

    // Compress using deflate
    const compressed = pako.deflate(jsonString)

    // Convert to base64 using URL-safe characters
    const base64 = btoa(String.fromCharCode.apply(null, compressed))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '') // Remove padding

    return base64
  } catch (e) {
    console.error('Failed to compress entries:', e)
    // Fallback to pipe-separated format
    return null
  }
}

/**
 * Decompress base64-encoded entries back to array
 * @param {string} compressed - Compressed base64 string
 * @returns {Array} Array of entry objects
 */
export function decompressEntries(compressed) {
  if (!compressed) return []

  try {
    // Restore base64 padding and characters
    let base64 = compressed.replace(/-/g, '+').replace(/_/g, '/')
    while (base64.length % 4) {
      base64 += '='
    }

    // Decode base64 to binary
    const binary = atob(base64)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i)
    }

    // Decompress
    const decompressed = pako.inflate(bytes, { to: 'string' })
    const names = JSON.parse(decompressed)

    // Convert back to entry objects
    return names.map((name) => ({
      id: makeId(),
      name,
    }))
  } catch (e) {
    console.error('Failed to decompress entries:', e)
    return []
  }
}

/**
 * Update URL with current entries without page reload
 * Uses compression only when it results in a shorter URL
 * @param {Array} entries - Array of entry objects
 */
export function updateUrlWithEntries(entries) {
  const url = new URL(window.location.href)

  // Clear both old and new format params
  url.searchParams.delete('entries')
  url.searchParams.delete('s') // 's' for state (compressed)

  if (entries && entries.length > 0) {
    const legacyString = serializeEntriesToUrl(entries)
    const compressed = compressEntries(entries)

    // Use whichever format is shorter (compression has overhead for small data)
    if (compressed && compressed.length < legacyString.length) {
      url.searchParams.set('s', compressed)
    } else {
      url.searchParams.set('entries', legacyString)
    }
  }

  // Use replaceState to avoid polluting browser history on every keystroke
  window.history.replaceState({}, '', url.toString())
}

/**
 * Get a shareable URL with current entries
 * Uses compression only when it results in a shorter URL
 * @param {Array} entries - Array of entry objects
 * @returns {string} Full shareable URL
 */
export function getShareableUrl(entries) {
  const url = new URL(window.location.origin + window.location.pathname)

  if (entries && entries.length > 0) {
    const legacyString = serializeEntriesToUrl(entries)
    const compressed = compressEntries(entries)

    // Use whichever format is shorter
    if (compressed && compressed.length < legacyString.length) {
      url.searchParams.set('s', compressed)
    } else {
      url.searchParams.set('entries', legacyString)
    }
  }

  return url.toString()
}

/**
 * Parse entries from URL - supports both legacy and compressed formats
 * @param {string} url - URL to parse (default: current URL)
 * @returns {Array} Array of entry objects
 */
export function parseEntriesFromUrl(url) {
  // Check for compressed format first (new)
  const compressed = getParamValue('s', url)
  if (compressed) {
    return decompressEntries(compressed)
  }

  // Fall back to legacy pipe-separated format
  const entriesParam = getParamValue('entries', url)
  if (entriesParam) {
    return parseEntriesFromString(entriesParam)
  }

  return []
}
