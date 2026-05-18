/**
 * Core types for the Spinner Wheel component
 */

export interface WheelEntry {
  id: string;
  name: string;
}

export interface WheelSegment {
  fillStyle: string;
  text: string;
  fullText: string;
  strokeStyle?: string; // Optional - when set, overrides wheel's default stroke
  startAngle?: number;
  endAngle?: number;
}

export interface CurrentSegment {
  style: string;
  text: string;
}

export type ThemeVariant = 'white' | 'dark';
export type LayoutVariant = 'default' | 'table';
export type ColorTheme = 'default' | 'rainbow' | 'sunset' | 'ocean' | 'forest' | 'candy' | 'neon' | 'pastel' | 'blues' | 'reds' | 'greens' | 'earth' | 'retro';

/**
 * Main SpinnerWheel component props (controlled)
 */
export interface SpinnerWheelProps {
  // Core state (controlled)
  entries: WheelEntry[];
  isSpinning: boolean;
  winner: WheelEntry | null;
  currentSegment: CurrentSegment;
  showWinnerPopup: boolean;

  // Event handlers
  onEntriesChange: (entries: WheelEntry[]) => void;
  onSpin: () => void;
  onSpinComplete: (winner: WheelEntry) => void;
  onSegmentChange?: (segment: CurrentSegment) => void;
  onWinnerPopupClose: () => void;

  // Configuration
  canvasSize?: number;
  variant?: ThemeVariant;
  layout?: LayoutVariant;
  showEntryInput?: boolean;
  audioEnabled?: boolean;
  confettiEnabled?: boolean;

  // Audio path overrides (forwarded to useAudio). Useful when the app is
  // hosted under a non-root base path and the default `/media/...` URLs
  // won't resolve.
  tickPath?: string;
  celebrationPath?: string;
  tickVolume?: number;
  celebrationVolume?: number;

  // Customization
  colors?: string[];
  colorTheme?: ColorTheme;
  spinDuration?: number;
  spinRevolutions?: number;
  pointerAngle?: number;

  // Style overrides
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Canvas-only component props
 */
export interface SpinnerWheelCanvasProps {
  entries: WheelEntry[];
  isSpinning: boolean;
  canvasSize?: number;
  pointerAngle?: number;
  colors?: string[];
  colorTheme?: ColorTheme;
  spinDuration?: number;
  spinRevolutions?: number;
  onSpinComplete?: (segment: WheelSegment) => void;
  onSegmentChange?: (segment: WheelSegment) => void;
  onTickSound?: () => void;
  onSpin?: () => void;
  className?: string;
  /** Custom ring image URL (defaults to built-in SVG) */
  ringImage?: string;
  /** Custom pointer image URL (defaults to built-in SVG) */
  pointerImage?: string;
}

/**
 * Entry management component props
 */
export interface SpinnerWheelEntriesProps {
  entries: WheelEntry[];
  winner: WheelEntry | null;
  isSpinning: boolean;
  variant?: ThemeVariant;
  maxEntryLength?: number;
  onAdd: (entries: WheelEntry[]) => void;
  onRemove: (index: number) => void;
  className?: string;
}

/**
 * Label component props
 */
export interface SpinnerWheelLabelProps {
  text: string;
  backgroundColor: string;
  showWinner?: boolean;
  variant?: ThemeVariant;
  className?: string;
}

/**
 * Imperative handle exposed by SpinnerWheelLabel — used to update the label
 * DOM directly during a spin without forcing a React re-render of the parent
 * tree every animation frame.
 */
export interface SpinnerWheelLabelHandle {
  setSegment: (text: string, backgroundColor: string) => void;
}

/**
 * Spin button props
 */
export interface SpinnerWheelSpinButtonProps {
  disabled?: boolean;
  onClick: () => void;
  className?: string;
}

/**
 * Winner popup props
 */
export interface SpinnerWheelWinnerPopupProps {
  show: boolean;
  winner: WheelEntry | null;
  backgroundColor: string;
  variant?: ThemeVariant;
  autoCloseDelay?: number;
  confettiEnabled?: boolean;
  onClose: () => void;
}

/**
 * State management hook options
 */
export interface UseSpinnerWheelStateOptions {
  initialEntries?: WheelEntry[];
  syncToUrl?: boolean;
  onWinnerSelected?: (winner: WheelEntry) => void;
}

/**
 * State management hook return type
 */
export interface UseSpinnerWheelStateReturn {
  // State
  entries: WheelEntry[];
  isSpinning: boolean;
  winner: WheelEntry | null;
  currentSegment: CurrentSegment;
  showWinnerPopup: boolean;

  // Actions
  setEntries: (entries: WheelEntry[]) => void;
  addEntries: (input: string) => void;
  removeEntry: (index: number) => void;
  clearEntries: () => void;
  spin: () => void;
  handleSpinComplete: (winner: WheelEntry) => void;
  handleSegmentChange: (segment: CurrentSegment) => void;
  closeWinnerPopup: () => void;
  reset: () => void;
}

/**
 * Audio hook options
 */
export interface UseAudioOptions {
  enabled?: boolean;
  tickPath?: string;
  celebrationPath?: string;
  tickVolume?: number;
  celebrationVolume?: number;
}

/**
 * Audio hook return type
 */
export interface UseAudioReturn {
  prepare: () => void;
  playTick: () => void;
  playCelebration: () => void;
  stopAll: () => void;
  setEnabled: (enabled: boolean) => void;
}

/**
 * Confetti hook options
 */
export interface UseConfettiOptions {
  enabled?: boolean;
  colors?: string[];
}

/**
 * Confetti hook return type
 */
export interface UseConfettiReturn {
  fire: () => void;
  reset: () => void;
}
