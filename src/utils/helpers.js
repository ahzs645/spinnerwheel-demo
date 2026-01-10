/**
 * Utility helper functions for the Spinner Wheel
 */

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
