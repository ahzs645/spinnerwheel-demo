/**
 * Spinner Wheel React Component Library
 *
 * A customizable spinning wheel component for random selection.
 *
 * @example
 * ```tsx
 * import { SpinnerWheel, useSpinnerWheelState } from '@spinnerwheel/react';
 *
 * function App() {
 *   const wheel = useSpinnerWheelState({
 *     initialEntries: [{ id: '1', name: 'Option A' }],
 *     syncToUrl: true,
 *   });
 *
 *   return (
 *     <SpinnerWheel
 *       entries={wheel.entries}
 *       isSpinning={wheel.isSpinning}
 *       winner={wheel.winner}
 *       currentSegment={wheel.currentSegment}
 *       showWinnerPopup={wheel.showWinnerPopup}
 *       onEntriesChange={wheel.setEntries}
 *       onSpin={wheel.spin}
 *       onSpinComplete={wheel.handleSpinComplete}
 *       onSegmentChange={wheel.handleSegmentChange}
 *       onWinnerPopupClose={wheel.closeWinnerPopup}
 *     />
 *   );
 * }
 * ```
 */

// Components
export {
  SpinnerWheel,
  SpinnerWheelCanvas,
  SpinnerWheelEntries,
  SpinnerWheelLabel,
  SpinnerWheelSpinButton,
  SpinnerWheelWinnerPopup,
} from './components';

// Hooks
export {
  useSpinnerWheelState,
  useWinwheel,
  useAudio,
  useConfetti,
} from './hooks';

// Utilities
export {
  SEGMENT_COLORS,
  CONFETTI_COLORS,
  DEFAULT_ENTRIES,
  getSegmentColor,
  truncateText,
  generateSegments,
  makeId,
  parseEntriesFromUrl,
  updateUrlWithEntries,
  getShareableUrl,
  parseCommaInput,
} from './utils';

// Types
export type {
  WheelEntry,
  WheelSegment,
  CurrentSegment,
  ThemeVariant,
  LayoutVariant,
  ColorTheme,
  SpinnerWheelProps,
  SpinnerWheelCanvasProps,
  SpinnerWheelEntriesProps,
  SpinnerWheelLabelProps,
  SpinnerWheelSpinButtonProps,
  SpinnerWheelWinnerPopupProps,
  UseSpinnerWheelStateOptions,
  UseSpinnerWheelStateReturn,
  UseAudioOptions,
  UseAudioReturn,
  UseConfettiOptions,
  UseConfettiReturn,
} from './types';

// Styles (import in your app)
import './components/SpinnerWheel.css';
import './components/SpinnerWheelCanvas.css';
import './components/SpinnerWheelEntries.css';
import './components/SpinnerWheelLabel.css';
import './components/SpinnerWheelSpinButton.css';
import './components/SpinnerWheelWinnerPopup.css';
