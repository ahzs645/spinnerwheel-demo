/**
 * Type declarations for Winwheel.js canvas library
 */

export interface WinwheelSegmentConfig {
  size?: number | null;
  text?: string;
  fillStyle?: string | null;
  strokeStyle?: string | null;
  lineWidth?: number | null;
  textFontFamily?: string | null;
  textFontSize?: number | null;
  textFontWeight?: string | null;
  textOrientation?: 'horizontal' | 'vertical' | 'curved' | null;
  textAlignment?: 'center' | 'inner' | 'outer' | null;
  textDirection?: 'normal' | 'reversed' | null;
  textMargin?: number | null;
  textFillStyle?: string | null;
  textStrokeStyle?: string | null;
  textLineWidth?: number | null;
  fullText?: string;
}

export interface WinwheelAnimationConfig {
  type: 'spinOngoing' | 'spinToStop' | 'spinAndBack';
  direction?: 'clockwise' | 'anti-clockwise';
  duration?: number;
  spins?: number;
  stopAngle?: number | null;
  easing?: string;
  yoyo?: boolean;
  repeat?: number;
  clearTheCanvas?: boolean;
  callbackFinished?: (segment: WinwheelSegment) => void;
  callbackBefore?: (segment: WinwheelSegment) => void;
  callbackAfter?: (segment: WinwheelSegment) => void;
  callbackSound?: () => void;
}

export interface WinwheelConfig {
  canvasId: string;
  centerX?: number | null;
  centerY?: number | null;
  outerRadius?: number | null;
  innerRadius?: number;
  numSegments: number;
  segments?: WinwheelSegmentConfig[];
  rotationAngle?: number;
  textFontFamily?: string;
  textFontSize?: number;
  textFontWeight?: string;
  textOrientation?: 'horizontal' | 'vertical' | 'curved';
  textAlignment?: 'center' | 'inner' | 'outer';
  textDirection?: 'normal' | 'reversed';
  textMargin?: number | null;
  textFillStyle?: string;
  textStrokeStyle?: string | null;
  textLineWidth?: number;
  fillStyle?: string;
  strokeStyle?: string | null;
  lineWidth?: number;
  clearTheCanvas?: boolean;
  drawText?: boolean;
  pointerAngle?: number;
  responsive?: boolean;
  scaleFactor?: number;
  drawMode?: 'code' | 'image' | 'segmentImage';
  animation?: WinwheelAnimationConfig;
  pointerGuide?: WinwheelPointerGuideConfig;
}

export interface WinwheelPointerGuideConfig {
  display?: boolean;
  strokeStyle?: string;
  lineWidth?: number;
}

export interface WinwheelSegment extends WinwheelSegmentConfig {
  startAngle: number;
  endAngle: number;
}

export interface WinwheelInstance {
  // Properties
  canvas: HTMLCanvasElement | null;
  ctx: CanvasRenderingContext2D | null;
  canvasId: string;
  centerX: number;
  centerY: number;
  outerRadius: number;
  innerRadius: number;
  numSegments: number;
  rotationAngle: number;
  segments: (WinwheelSegment | null)[];
  animation: WinwheelAnimationConfig;
  scaleFactor: number;
  pointerAngle: number;

  // Methods
  draw: (clearCanvas?: boolean) => void;
  clearCanvas: () => void;
  startAnimation: () => void;
  stopAnimation: (canCallback?: boolean) => void;
  pauseAnimation: () => void;
  resumeAnimation: () => void;
  getIndicatedSegment: () => WinwheelSegment;
  getIndicatedSegmentNumber: () => number;
  getRotationPosition: () => number;
  updateSegmentSizes: () => void;
  addSegment: (options?: WinwheelSegmentConfig, position?: number) => WinwheelSegment;
  deleteSegment: (position?: number) => void;
  setCenter: (x: number, y: number) => void;
  setCanvasId: (id: string) => void;
  windowToCanvas: (x: number, y: number) => { x: number; y: number };
  getSegmentAt: (x: number, y: number) => WinwheelSegment | null;
  getSegmentNumberAt: (x: number, y: number) => number | null;
  getRandomForSegment: (segmentNumber: number) => number;
  degToRad: (degrees: number) => number;
}

export declare class Winwheel implements WinwheelInstance {
  constructor(options?: WinwheelConfig, drawWheel?: boolean);

  canvas: HTMLCanvasElement | null;
  ctx: CanvasRenderingContext2D | null;
  canvasId: string;
  centerX: number;
  centerY: number;
  outerRadius: number;
  innerRadius: number;
  numSegments: number;
  rotationAngle: number;
  segments: (WinwheelSegment | null)[];
  animation: WinwheelAnimationConfig;
  scaleFactor: number;
  pointerAngle: number;

  draw(clearCanvas?: boolean): void;
  clearCanvas(): void;
  startAnimation(): void;
  stopAnimation(canCallback?: boolean): void;
  pauseAnimation(): void;
  resumeAnimation(): void;
  getIndicatedSegment(): WinwheelSegment;
  getIndicatedSegmentNumber(): number;
  getRotationPosition(): number;
  updateSegmentSizes(): void;
  addSegment(options?: WinwheelSegmentConfig, position?: number): WinwheelSegment;
  deleteSegment(position?: number): void;
  setCenter(x: number, y: number): void;
  setCanvasId(id: string): void;
  windowToCanvas(x: number, y: number): { x: number; y: number };
  getSegmentAt(x: number, y: number): WinwheelSegment | null;
  getSegmentNumberAt(x: number, y: number): number | null;
  getRandomForSegment(segmentNumber: number): number;
  degToRad(degrees: number): number;
}

export declare class Segment implements WinwheelSegment {
  constructor(options?: WinwheelSegmentConfig);
  size: number | null;
  text: string;
  fillStyle: string | null;
  strokeStyle: string | null;
  lineWidth: number | null;
  textFontFamily: string | null;
  textFontSize: number | null;
  textFontWeight: string | null;
  textOrientation: 'horizontal' | 'vertical' | 'curved' | null;
  textAlignment: 'center' | 'inner' | 'outer' | null;
  textDirection: 'normal' | 'reversed' | null;
  textMargin: number | null;
  textFillStyle: string | null;
  textStrokeStyle: string | null;
  textLineWidth: number | null;
  startAngle: number;
  endAngle: number;
}

export declare class Animation {
  constructor(options?: WinwheelAnimationConfig);
  type: 'spinOngoing' | 'spinToStop' | 'spinAndBack';
  direction: 'clockwise' | 'anti-clockwise';
  duration: number;
  spins: number;
  stopAngle: number | null;
  easing: string;
  yoyo: boolean;
  repeat: number;
  clearTheCanvas: boolean;
  callbackFinished: ((segment: WinwheelSegment) => void) | null;
  callbackBefore: ((segment: WinwheelSegment) => void) | null;
  callbackAfter: ((segment: WinwheelSegment) => void) | null;
  callbackSound: (() => void) | null;
}

export declare class PointerGuide {
  constructor(options?: WinwheelPointerGuideConfig);
  display: boolean;
  strokeStyle: string;
  lineWidth: number;
}
