import type { ReadCardRequest } from './scanner.schemas.js';

/**
 * Models name text direction far more reliably than they pick a rotation angle,
 * so the model reports the direction and we convert it to clockwise degrees.
 */
export const ROTATION_FOR_DIRECTION = {
  upright: 0,
  top_to_bottom: 270,
  upside_down: 180,
  bottom_to_top: 90,
} as const;
export type TextDirection = keyof typeof ROTATION_FOR_DIRECTION;

/**
 * Chosen by benchmark against gpt-5.4-nano, gpt-5-nano, gpt-4o-mini and the gpt-4.1 family: the only model
 * that reliably found the card edges, rejected non-card photos and read every field, at ~1–2 s per scan.
 */
export const CARD_READER_MODEL = 'gpt-5.4-mini';

export const CARD_BOUNDS_JSON_SCHEMA = {
  anyOf: [
    {
      type: 'object',
      additionalProperties: false,
      required: ['x', 'y', 'width', 'height'],
      properties: { x: { type: 'number' }, y: { type: 'number' }, width: { type: 'number' }, height: { type: 'number' } },
    },
    { type: 'null' },
  ],
} as const;

export function toImageDataUrl(input: ReadCardRequest) {
  return `data:${input.mimeType};base64,${input.image.replace(/\s/g, '')}`;
}
