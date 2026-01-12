/**
 * Utility helper functions for the Spinner Wheel
 */

import pako from 'pako';
import type { WheelEntry } from '../types/wheel';

/**
 * Generate a random alphanumeric ID
 */
export function makeId(length: number = 5): string {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

/**
 * Get a URL query parameter value
 */
export function getParamValue(param: string, url?: string): string | null {
  const targetUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

  const escapedParam = param.replace(/[[\]]/g, '\\$&');
  const regex = new RegExp(`[?&]${escapedParam}(=([^&#]*)|&|#|$)`);
  const results = regex.exec(targetUrl);

  if (!results) return null;
  if (!results[2]) return '';

  return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

/**
 * Debounce a function
 */
export function debounce<T extends (...args: Parameters<T>) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function executedFunction(...args: Parameters<T>): void {
    const later = () => {
      timeout = null;
      func(...args);
    };
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle a function
 */
export function throttle<T extends (...args: Parameters<T>) => void>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;

  return function executedFunction(...args: Parameters<T>): void {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * Parse entries from a pipe-separated string
 */
export function parseEntriesFromString(entriesString: string): WheelEntry[] {
  if (!entriesString) return [];

  return entriesString.split('|').map((name) => ({
    id: makeId(),
    name: name.trim(),
  }));
}

/**
 * Parse comma-separated input into entries
 */
export function parseCommaInput(input: string): WheelEntry[] {
  if (!input) return [];

  return input
    .split(',')
    .map((name) => name.trim())
    .filter((name) => name.length > 0)
    .map((name) => ({
      id: makeId(),
      name,
    }));
}

/**
 * Serialize entries to a URL-safe string (legacy pipe format)
 */
export function serializeEntriesToUrl(entries: WheelEntry[]): string {
  if (!entries || entries.length === 0) return '';
  return entries.map((e) => e.name).join('|');
}

/**
 * Compress and base64-encode entry names for compact URL sharing
 */
export function compressEntries(entries: WheelEntry[]): string | null {
  if (!entries || entries.length === 0) return '';

  try {
    // Extract just the names as a simple array
    const names = entries.map((e) => e.name);
    const jsonString = JSON.stringify(names);

    // Compress using deflate
    const compressed = pako.deflate(jsonString);

    // Convert to base64 using URL-safe characters
    const base64 = btoa(String.fromCharCode.apply(null, Array.from(compressed)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, ''); // Remove padding

    return base64;
  } catch (e) {
    console.error('Failed to compress entries:', e);
    return null;
  }
}

/**
 * Decompress base64-encoded entries back to array
 */
export function decompressEntries(compressed: string): WheelEntry[] {
  if (!compressed) return [];

  try {
    // Restore base64 padding and characters
    let base64 = compressed.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }

    // Decode base64 to binary
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    // Decompress
    const decompressed = pako.inflate(bytes, { to: 'string' });
    const names = JSON.parse(decompressed) as string[];

    // Convert back to entry objects
    return names.map((name) => ({
      id: makeId(),
      name,
    }));
  } catch (e) {
    console.error('Failed to decompress entries:', e);
    return [];
  }
}

/**
 * Update URL with current entries without page reload
 */
export function updateUrlWithEntries(entries: WheelEntry[]): void {
  if (typeof window === 'undefined') return;

  const url = new URL(window.location.href);

  // Clear both old and new format params
  url.searchParams.delete('entries');
  url.searchParams.delete('s');

  if (entries && entries.length > 0) {
    const legacyString = serializeEntriesToUrl(entries);
    const compressed = compressEntries(entries);

    // Use whichever format is shorter
    if (compressed && compressed.length < legacyString.length) {
      url.searchParams.set('s', compressed);
    } else {
      url.searchParams.set('entries', legacyString);
    }
  }

  // Use replaceState to avoid polluting browser history
  window.history.replaceState({}, '', url.toString());
}

/**
 * Get a shareable URL with current entries
 */
export function getShareableUrl(entries: WheelEntry[]): string {
  if (typeof window === 'undefined') return '';

  const url = new URL(window.location.origin + window.location.pathname);

  if (entries && entries.length > 0) {
    const legacyString = serializeEntriesToUrl(entries);
    const compressed = compressEntries(entries);

    if (compressed && compressed.length < legacyString.length) {
      url.searchParams.set('s', compressed);
    } else {
      url.searchParams.set('entries', legacyString);
    }
  }

  return url.toString();
}

/**
 * Parse entries from URL - supports both legacy and compressed formats
 */
export function parseEntriesFromUrl(url?: string): WheelEntry[] {
  // Check for compressed format first (new)
  const compressed = getParamValue('s', url);
  if (compressed) {
    return decompressEntries(compressed);
  }

  // Fall back to legacy pipe-separated format
  const entriesParam = getParamValue('entries', url);
  if (entriesParam) {
    return parseEntriesFromString(entriesParam);
  }

  return [];
}
