import type { GraphKeyboardCommandKey, GraphViewportSnapshot } from '../model/markdownAstTypes';

export interface GraphKeyboardBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export const PAN_STEP = 120;
const MIN_ZOOM_FOR_STEP = 0.2;
const MAX_ZOOM_FOR_STEP = 2;

export const DEFAULT_GRAPH_KEYBOARD_BOUNDS: GraphKeyboardBounds = {
  minX: -2400,
  maxX: 2400,
  minY: -3200,
  maxY: 3200,
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export const isKeyboardPanKey = (key: string): key is GraphKeyboardCommandKey =>
  key === 'ArrowUp' ||
  key === 'ArrowDown' ||
  key === 'ArrowLeft' ||
  key === 'ArrowRight' ||
  key === 'Home' ||
  key === 'End';

export const computeKeyboardPanViewport = (
  viewport: Pick<GraphViewportSnapshot, 'x' | 'y' | 'zoom'>,
  key: GraphKeyboardCommandKey,
  bounds: GraphKeyboardBounds = DEFAULT_GRAPH_KEYBOARD_BOUNDS
): {
  next: Pick<GraphViewportSnapshot, 'x' | 'y' | 'zoom'>;
  applied: boolean;
} => {
  const safeZoom = Math.min(MAX_ZOOM_FOR_STEP, Math.max(MIN_ZOOM_FOR_STEP, viewport.zoom || 1));
  const step = PAN_STEP / safeZoom;
  let nextX = viewport.x;
  let nextY = viewport.y;

  if (key === 'ArrowLeft') nextX -= step;
  if (key === 'ArrowRight') nextX += step;
  if (key === 'ArrowUp') nextY -= step;
  if (key === 'ArrowDown') nextY += step;
  if (key === 'Home') nextY = bounds.minY;
  if (key === 'End') nextY = bounds.maxY;

  const next = {
    x: clamp(nextX, bounds.minX, bounds.maxX),
    y: clamp(nextY, bounds.minY, bounds.maxY),
    zoom: viewport.zoom,
  };

  const applied = next.x !== viewport.x || next.y !== viewport.y;
  return { next, applied };
};

