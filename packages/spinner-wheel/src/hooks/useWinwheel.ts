/**
 * React hook for managing Winwheel.js canvas library
 */

import { useRef, useEffect, useCallback, useMemo } from 'react';
// @ts-expect-error - Winwheel is a JS library without types
import { Winwheel } from '../lib/Winwheel';
import { generateSegments } from '../utils/colors';
import type { WheelEntry, WheelSegment } from '../types/wheel';
import type { WinwheelInstance, WinwheelSegment } from '../types/winwheel.d';

const MAX_SEGMENTS = 60;
const TEXT_SIZE_BASE = 26;

interface UseWinwheelOptions {
  canvasId: string;
  entries: WheelEntry[];
  canvasSize?: number;
  pointerAngle?: number;
  colors?: string[];
  spinDuration?: number;
  spinRevolutions?: number;
  onSegmentChange?: (segment: WheelSegment) => void;
  onSpinComplete?: (segment: WheelSegment) => void;
  onTickSound?: () => void;
}

interface UseWinwheelReturn {
  wheelRef: React.MutableRefObject<WinwheelInstance | null>;
  startIdleSpin: () => void;
  startRealSpin: (winnerIndex: number) => void;
  stopSpin: () => void;
  redraw: () => void;
}

/**
 * Calculate font size based on segment count
 */
function calculateFontSize(count: number): number {
  return TEXT_SIZE_BASE - Math.floor(count / 4);
}

/**
 * Calculate max text length based on entry count
 */
function calculateMaxTextLength(count: number): number {
  return 121 - Math.floor(count / 4) * 1.125;
}

export function useWinwheel(options: UseWinwheelOptions): UseWinwheelReturn {
  const wheelRef = useRef<WinwheelInstance | null>(null);
  const prevEntriesRef = useRef<string>('');
  const optionsRef = useRef(options);

  // Keep options ref updated
  optionsRef.current = options;

  // Generate wheel segments from entries
  // generateSegments handles the >60 entries case automatically
  const segments = useMemo(() => {
    const maxTextLength = calculateMaxTextLength(Math.min(options.entries.length, MAX_SEGMENTS));
    return generateSegments(options.entries, maxTextLength, options.colors);
  }, [options.entries, options.colors]);

  // Start idle spin animation
  const startIdleSpin = useCallback(() => {
    const { canvasId, pointerAngle = 309 } = optionsRef.current;

    // Check if canvas exists in DOM
    const canvas = document.getElementById(canvasId);
    if (!canvas) {
      console.warn('Canvas not found:', canvasId);
      return;
    }

    // Preserve rotation angle if wheel exists
    const rotationAngle = wheelRef.current?.rotationAngle || 0;

    // Clear existing wheel
    if (wheelRef.current) {
      wheelRef.current.stopAnimation(false);
      wheelRef.current.clearCanvas();
    }

    wheelRef.current = new Winwheel({
      canvasId,
      pointerAngle,
      rotationAngle,
      numSegments: segments.length,
      segments,
      drawText: true,
      textFontFamily: 'Arial',
      textFontSize: calculateFontSize(segments.length),
      textFontWeight: 'bold',
      textOrientation: 'horizontal',
      textAlignment: 'outer',
      textMargin: 10,
      textFillStyle: 'white',
      strokeStyle: null, // Per-segment strokeStyle takes precedence
      lineWidth: 1,
      animation: {
        type: 'spinOngoing',
        duration: 1000,
        spins: 10,
        easing: 'Linear.easeNone',
      },
    }) as WinwheelInstance;

    wheelRef.current.startAnimation();
  }, [segments]);

  // Start real spin with winner selection
  const startRealSpin = useCallback(
    (winnerIndex: number) => {
      const {
        canvasId,
        pointerAngle = 309,
        spinDuration = 10,
        spinRevolutions = 7,
        onSegmentChange,
        onSpinComplete,
        onTickSound,
      } = optionsRef.current;

      // Clear existing wheel
      if (wheelRef.current) {
        wheelRef.current.stopAnimation(false);
        wheelRef.current.clearCanvas();
      }

      const segmentAngle = 360 / segments.length;
      const stopAngle = segmentAngle * winnerIndex + segmentAngle / 2;

      wheelRef.current = new Winwheel({
        canvasId,
        pointerAngle,
        rotationAngle: 0,
        numSegments: segments.length,
        segments,
        drawText: true,
        textFontFamily: 'Arial',
        textFontSize: calculateFontSize(segments.length),
        textFontWeight: 'bold',
        textOrientation: 'horizontal',
        textAlignment: 'outer',
        textMargin: 10,
        textFillStyle: 'white',
        strokeStyle: null, // Per-segment strokeStyle takes precedence
        lineWidth: 1,
        animation: {
          type: 'spinToStop',
          duration: spinDuration,
          spins: spinRevolutions,
          easing: 'Power1.easeOut',
          stopAngle,
          callbackFinished: (segment: WinwheelSegment & { fullText?: string }) => {
            onSpinComplete?.({
              fillStyle: segment.fillStyle || '',
              text: segment.text || '',
              fullText: segment.fullText || segment.text || '',
            });
          },
          callbackAfter: (segment: WinwheelSegment & { fullText?: string }) => {
            onSegmentChange?.({
              fillStyle: segment.fillStyle || '',
              text: segment.text || '',
              fullText: segment.fullText || segment.text || '',
            });
          },
          callbackSound: onTickSound,
        },
      }) as WinwheelInstance;

      wheelRef.current.startAnimation();
    },
    [segments]
  );

  // Stop current animation
  const stopSpin = useCallback(() => {
    if (wheelRef.current) {
      wheelRef.current.stopAnimation(false);
    }
  }, []);

  // Redraw wheel
  const redraw = useCallback(() => {
    if (wheelRef.current) {
      wheelRef.current.draw(true);
    }
  }, []);

  // Initialize/reinitialize wheel when entries change
  useEffect(() => {
    const serialized = JSON.stringify(options.entries);
    if (serialized !== prevEntriesRef.current) {
      prevEntriesRef.current = serialized;
      // Use requestAnimationFrame to ensure canvas is in DOM
      const rafId = requestAnimationFrame(() => {
        startIdleSpin();
      });
      return () => cancelAnimationFrame(rafId);
    }
  }, [options.entries, startIdleSpin]);

  // Also run on initial mount with a fallback
  useEffect(() => {
    // Double-check initialization after a short delay
    const timer = setTimeout(() => {
      if (!wheelRef.current) {
        startIdleSpin();
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [startIdleSpin]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (wheelRef.current) {
        wheelRef.current.stopAnimation(false);
        wheelRef.current.clearCanvas();
      }
    };
  }, []);

  return {
    wheelRef,
    startIdleSpin,
    startRealSpin,
    stopSpin,
    redraw,
  };
}
