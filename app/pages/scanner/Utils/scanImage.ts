import { ImageManipulator, SaveFormat, type ImageRef } from 'expo-image-manipulator';
import { detectCardAsync } from '@/modules/card-rectangle-detector';
import type { CapturedCard, CardBounds, CardReading, ProcessedCard } from '../types/scanner.types';

/** Longest edge kept for the stored card photo. */
export const WORKING_MAX_EDGE = 1600;
/** Longest edge sent to the card reader; enough for small print, small enough to upload quickly. */
export const READER_MAX_EDGE = 1280;
/** JPEG quality for stored card photos: sharp for reading, small enough to upload quickly on mobile. */
export const STORED_QUALITY = 0.8;
/** Extra margin around the detected card so the crop never clips its edges. */
const CROP_PADDING = 0.02;

export type Size = { width: number; height: number };

export function resizeFor(image: Size, maxEdge: number) {
  if (Math.max(image.width, image.height) <= maxEdge) return null;
  return image.width >= image.height ? { width: maxEdge } : { height: maxEdge };
}

/**
 * Every pass starts from the photo file, never from an already rendered image: on iOS a resized image
 * can come back in extended (16-bit) colour, and starting a new pass from it fails in the manipulator's
 * orientation step ("Calling the 'renderAsync' function has failed"). Resizing is always the last step.
 */
export async function render(uri: string, apply?: (context: ReturnType<typeof ImageManipulator.manipulate>) => void): Promise<ImageRef> {
  const context = ImageManipulator.manipulate(uri);
  apply?.(context);
  return context.renderAsync();
}

/** Pixel size of the photo with its camera orientation applied, the space the reader's coordinates use. */
export async function orientedSize(uri: string): Promise<Size> {
  const image = await render(uri);
  return { width: image.width, height: image.height };
}

export async function cropToBounds(
  uri: string,
  size: Size,
  bounds: CardBounds,
  rotation: CardReading['rotation'],
  padX = CROP_PADDING,
  padY = CROP_PADDING,
): Promise<string> {
  const left = Math.floor(Math.max(0, bounds.x - padX) * size.width);
  const top = Math.floor(Math.max(0, bounds.y - padY) * size.height);
  const right = Math.ceil(Math.min(1, bounds.x + bounds.width + padX) * size.width);
  const bottom = Math.ceil(Math.min(1, bounds.y + bounds.height + padY) * size.height);
  const crop = {
    originX: left,
    originY: top,
    width: Math.min(size.width - left, right - left),
    height: Math.min(size.height - top, bottom - top),
  };
  const resize = resizeFor(crop, WORKING_MAX_EDGE);
  const cropped = await render(uri, (context) => {
    context.crop(crop);
    // Sideways guesses are unreliable, so only upside-down photos are turned automatically.
    if (rotation === 180) context.rotate(180);
    if (resize) context.resize(resize);
  });
  return (await cropped.saveAsync({ format: SaveFormat.JPEG, compress: STORED_QUALITY })).uri;
}

/** Finds and straightens the card using the device's native detector. */
export async function straightenOnDevice(card: CapturedCard): Promise<ProcessedCard | null> {
  try {
    const detected = await detectCardAsync(card.uri, { quality: STORED_QUALITY });
    if (!detected) return null;
    return { ...card, uri: detected.uri, edgeDetected: true, originalUri: card.uri, autoCropped: true, mimeType: 'image/jpeg', fileName: undefined };
  } catch {
    // Fall back to the reader's crop rather than failing the scan.
    return null;
  }
}
