/**
 * Canvas component - renders the wheel using Winwheel.js
 */

import React, { useId, useEffect, useRef } from 'react';
import { useWinwheel } from '../hooks/useWinwheel';
import { SpinnerWheelSpinButton } from './SpinnerWheelSpinButton';
import { DEFAULT_ENTRIES } from '../utils/colors';
import type { SpinnerWheelCanvasProps, WheelSegment } from '../types/wheel';
import './SpinnerWheelCanvas.css';

// Import SVGs as raw strings for inline embedding
import wheelRingSvg from '../assets/wheel-ring.svg?raw';
import pointerStarSvg from '../assets/pointer-star.svg?raw';

export const SpinnerWheelCanvas: React.FC<SpinnerWheelCanvasProps> = ({
  entries,
  isSpinning,
  canvasSize = 465,
  pointerAngle = 309,
  colors,
  colorTheme = 'default',
  spinDuration = 10,
  spinRevolutions = 7,
  onSpinComplete,
  onSegmentChange,
  onTickSound,
  onSpin,
  className = '',
  ringImage,
  pointerImage,
}) => {
  const uniqueId = useId().replace(/:/g, '');
  const canvasId = `wheel-canvas-${uniqueId}`;
  const hasInitiatedSpinRef = useRef(false);
  const winnerIndexRef = useRef(-1);

  // Display entries (show defaults if empty)
  const displayEntries = entries.length > 0 ? entries : DEFAULT_ENTRIES;

  // Handle spin completion - map segment back to entry
  const handleSpinComplete = (segment: WheelSegment) => {
    if (onSpinComplete) {
      const winnerEntry = displayEntries[winnerIndexRef.current];
      if (winnerEntry) {
        // Always include the actual winner's name in fullText
        // This is needed for >60 entries case where segments have no text
        onSpinComplete({
          ...segment,
          fullText: winnerEntry.name,
          text: winnerEntry.name,
        });
      }
    }
  };

  // Handle segment change during spin
  const handleSegmentChange = (segment: WheelSegment) => {
    if (onSegmentChange) {
      // For >60 entries, segment.text is empty, so we just pass the color
      // For <=60 entries, segment has text from the entry
      onSegmentChange(segment);
    }
  };

  const { startRealSpin } = useWinwheel({
    canvasId,
    entries: displayEntries,
    canvasSize,
    pointerAngle,
    colors,
    colorTheme,
    spinDuration,
    spinRevolutions,
    onSegmentChange: handleSegmentChange,
    onSpinComplete: handleSpinComplete,
    onTickSound,
  });

  // Handle spin state changes
  useEffect(() => {
    if (isSpinning && !hasInitiatedSpinRef.current) {
      hasInitiatedSpinRef.current = true;
      // Select random winner
      winnerIndexRef.current = Math.floor(Math.random() * displayEntries.length);
      startRealSpin(winnerIndexRef.current);
    } else if (!isSpinning && hasInitiatedSpinRef.current) {
      hasInitiatedSpinRef.current = false;
    }
  }, [isSpinning, displayEntries.length, startRealSpin]);

  const handleSpinClick = () => {
    if (isSpinning || displayEntries.length === 0) return;
    onSpin?.();
  };

  return (
    <div className={`wheel-canvas ${className}`}>
      {/* White circular background (visible on narrow screens) */}
      <div className="bg-spinner-wheel" />

      {/* Wheel ring background - inline SVG or custom image */}
      {ringImage ? (
        <img className="wheel-ring" src={ringImage} alt="wheel background" />
      ) : (
        <div
          className="wheel-ring"
          dangerouslySetInnerHTML={{ __html: wheelRingSvg }}
          aria-label="wheel background"
        />
      )}

      {/* Star pointer indicator - inline SVG or custom image */}
      {pointerImage ? (
        <img className="wheel-pointer" src={pointerImage} alt="pointer" />
      ) : (
        <div
          className="wheel-pointer"
          dangerouslySetInnerHTML={{ __html: pointerStarSvg }}
          aria-label="pointer"
        />
      )}

      {/* Spin button in center */}
      <div className="spin-btn-wrap">
        <SpinnerWheelSpinButton disabled={isSpinning} onClick={handleSpinClick} />
      </div>

      {/* Canvas for wheel rendering */}
      <canvas id={canvasId} width={canvasSize} height={canvasSize}>
        <p className="canvas-fallback">
          Sorry, your browser doesn't support canvas. Please try another.
        </p>
      </canvas>
    </div>
  );
};

export default SpinnerWheelCanvas;
