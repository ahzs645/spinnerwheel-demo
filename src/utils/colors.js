/**
 * Color palettes and schemes for the Spinner Wheel
 */

// Main wheel segment colors (RGBA)
export const WHEEL_COLORS = [
  'rgba(78, 170, 241, 1)',
  'rgba(255, 175, 9, 1)',
  'rgba(40, 194, 112, 1)',
  'rgba(253, 93, 161, 1)',
  'rgba(118, 105, 191, 1)',
  'rgba(18, 67, 69, 1)',
  'rgba(156, 162, 174, 1)',
  'rgba(79, 151, 241, 1)',
  'rgba(255, 199, 0, 1)',
  'rgba(40, 194, 129, 1)',
  'rgba(253, 93, 142, 1)',
  'rgba(127, 105, 191, 1)',
  'rgba(37, 43, 53, 1)',
  'rgba(156, 165, 174, 1)',
  'rgba(77, 183, 240, 1)',
  'rgba(255, 156, 16, 1)',
  'rgba(40, 194, 99, 1)',
  'rgba(253, 92, 173, 1)',
  'rgba(110, 105, 191, 1)',
  'rgba(59, 30, 54, 1)',
  'rgba(162, 155, 175, 1)',
  'rgba(116, 76, 242, 1)',
  'rgba(154, 240, 37, 1)',
  'rgba(43, 158, 195, 1)',
  'rgba(253, 152, 89, 1)',
  'rgba(182, 105, 191, 1)',
  'rgba(55, 52, 33, 1)',
  'rgba(155, 170, 174, 1)',
  'rgba(74, 225, 239, 1)',
  'rgba(255, 100, 28, 1)',
]

// Hex colors for confetti
export const CONFETTI_COLORS = ['4EAAF1', '#FFAF09', '#28C270', '#FF5DA1', '#7669BF', '#124345']

// Default base colors for themes
export const BASE_COLORS = [
  { color: '#ffffff', textColor: '#313131' },
  { color: '#c9e6fd', textColor: '#313131' },
  { color: '#fff4da', textColor: '#313131' },
  { color: '#FFEBF8', textColor: '#313131' },
  { color: '#222222', textColor: '#ffffff' },
  { color: '#212a4c', textColor: '#ffffff' },
  { color: '#541330', textColor: '#ffffff' },
]

// Lighter color variants for backgrounds
export const LIGHTER_COLORS = [
  '#c7e2f4',
  '#fce4b6',
  '#bee9cd',
  '#fbcadc',
  '#d3cfe5',
  '#b6c3c1',
  '#dedfe0',
  '#c7dcf4',
  '#fcebb6',
  '#bee9d3',
  '#fbcbd7',
  '#d5cfe5',
  '#bbbcbc',
  '#dee0e0',
  '#c7e6f4',
  '#fcddb7',
  '#bee9ca',
  '#fbcae0',
  '#d1cfe5',
  '#c1b8bc',
  '#e0dde0',
  '#d2c7f4',
  '#ddf7bb',
  '#bedee7',
  '#fbdcc8',
  '#e6cee5',
  '#c0beb6',
  '#dee1e0',
  '#c7f2f3',
  '#fccdb7',
]

// Predefined color schemes for different segment counts
export const SEGMENT_COLORS = {
  1: ['#BC2828'],
  2: ['#D3362A', '#199BD3'],
  3: ['#115FE3', '#D3362A', '#FED103'],
  4: ['#8C01FA', '#FB6D02', '#FEE603', '#62C52F'],
  5: ['#8C01FA', '#D50156', '#FC8E02', '#62C52F', '#115FE3'],
  6: ['#D50156', '#ED4F24', '#FDC702', '#62C52F', '#1581DA', '#5D0AF9'],
  7: ['#C4017D', '#ED4F24', '#FDBA02', '#CFDF02', '#62C52F', '#0A2FF1', '#7E04FA'],
  8: ['#8D01F8', '#CA016F', '#FB3501', '#FC9E02', '#FEE503', '#62C52F', '#0760ED', '#2C13F8'],
  9: ['#D10160', '#FB2D01', '#FF6700', '#FED103', '#B0DA02', '#31AF64', '#0F57E5', '#460EF8', '#9001F1'],
  10: [
    '#D3015A',
    '#FB2C01',
    '#FC7C02',
    '#FED103',
    '#CFDF02',
    '#68C822',
    '#22A0BE',
    '#0719F7',
    '#5D0AF9',
    '#9701E0',
  ],
  11: [
    '#D60153',
    '#FB2B01',
    '#FC7F02',
    '#FDC402',
    '#F0E503',
    '#77D100',
    '#39AD8C',
    '#105DE4',
    '#2A13F8',
    '#6E07F9',
    '#9B01D7',
  ],
  12: [
    '#A701BD',
    '#DB0149',
    '#FA2601',
    '#FB6A02',
    '#FCAB02',
    '#FEDD03',
    '#B6DB02',
    '#61C531',
    '#25A2B7',
    '#0E4BE9',
    '#3B10F8',
    '#8203FA',
  ],
}

// Default entries for the wheel
export const DEFAULT_ENTRIES = [
  { name: 'Entry 1', id: 1 },
  { name: 'Entry 2', id: 2 },
  { name: 'Entry 3', id: 3 },
  { name: 'Entry 4', id: 4 },
  { name: 'Entry 5', id: 5 },
  { name: 'Entry 6', id: 6 },
  { name: 'Entry 7', id: 7 },
  { name: 'Entry 8', id: 8 },
]

/**
 * Get color for a segment based on index and total count
 * @param {number} index - Segment index
 * @param {number} total - Total number of segments
 * @returns {string} Color string
 */
export function getSegmentColor(index, total) {
  // Use predefined colors if available
  if (SEGMENT_COLORS[total]) {
    return SEGMENT_COLORS[total][index]
  }

  // Generate HSL color for larger segment counts
  const hue = (index / total) * 360
  return `hsla(${hue}, 80%, 50%, 1)`
}

/**
 * Generate segments config from entries
 * @param {Array} entries - Array of entry objects with name property
 * @param {number} maxTextWidth - Maximum text width for truncation
 * @returns {Array} Array of segment configurations
 */
export function generateSegments(entries, maxTextWidth = 121) {
  const total = entries.length

  return entries.map((entry, index) => {
    const color = getSegmentColor(index, total)
    return {
      fillStyle: color,
      text: truncateText(entry.name, maxTextWidth),
      fullText: entry.name,
    }
  })
}

/**
 * Truncate text to fit within specified width
 * @param {string} text - Text to truncate
 * @param {number} maxWidth - Maximum width in characters
 * @returns {string} Truncated text
 */
export function truncateText(text, maxWidth) {
  if (!text) return ''
  if (text.length <= maxWidth) return text
  return text.substring(0, maxWidth - 3) + '...'
}
