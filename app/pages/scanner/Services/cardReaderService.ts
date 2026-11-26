// pages/scanner/Services/cardReaderService.ts
import { SaveFormat } from 'expo-image-manipulator';
import { Platform } from 'react-native';
import { apiRequest } from '@/services/api/client';
import type { CardReading, ProcessedCard } from '../types/scanner.types';
import { READER_MAX_EDGE, STORED_QUALITY, WORKING_MAX_EDGE, cropToBounds, orientedSize, render, resizeFor, straightenOnDevice, type Size } from '../Utils/scanImage';

async function requestReading(uri: string, size: Size) {
  const resize = resizeFor(size, READER_MAX_EDGE);
  const small = await render(uri, (context) => {
    if (resize) context.resize(resize);
  });
  const { base64, uri: readerUri } = await small.saveAsync({ format: SaveFormat.JPEG, compress: 0.7, base64: true });
  if (!base64) throw new Error('Could not prepare the photo.');
  // Uploading the photo and reading it with the model can take longer than an ordinary request.
  const reading = await apiRequest<CardReading>('/scanner/read', { method: 'POST', body: { image: base64, mimeType: 'image/jpeg' }, timeoutMs: 90_000 });
  return { reading, readerUri, readerSize: { width: small.width, height: small.height } };
}

export async function prepareCardPhoto(captured: ProcessedCard): Promise<ProcessedCard> {
  if (captured.edgeDetected || captured.autoCropped) return captured;
  return (await straightenOnDevice(captured)) ?? captured;
}

/** Reads the card and uses the reader's bounds to guide a fallback crop. */
export async function readCardPhoto(card: ProcessedCard): Promise<{ card: ProcessedCard; reading: CardReading }> {
  const size = await orientedSize(card.uri);
  const { reading, readerUri, readerSize } = await requestReading(card.uri, size);
  if (card.edgeDetected || card.autoCropped || !reading.isBusinessCard || !reading.cardBounds) return { card, reading };

  if (Platform.OS === 'android') {
    // The reader's box can be offset. Search a wider area of the exact JPEG it saw and let
    // OpenCV find all four physical corners before showing a crop in Review Contact.
    const bounds = reading.cardBounds;
    const searchUri = await cropToBounds(readerUri, readerSize, bounds, 0, bounds.width / 2, bounds.height / 2);
    const detected = await straightenOnDevice({ ...card, uri: searchUri });
    return { card: detected ? { ...detected, originalUri: card.uri } : card, reading };
  }

  const uri = await cropToBounds(card.uri, size, reading.cardBounds, reading.rotation);
  return {
    card: { ...card, uri, originalUri: card.uri, autoCropped: true, mimeType: 'image/jpeg', fileName: undefined },
    reading,
  };
}

/**
 * Shrinks a card photo to the stored size before upload. Camera-sized photos (native scanner output,
 * photos that were never cropped) are often several MB; ones already at the stored size are sent as is.
 */
export async function prepareCardPhotoForUpload<T extends { uri: string; mimeType?: string; fileName?: string }>(photo: T): Promise<T> {
  try {
    const size = await orientedSize(photo.uri);
    const resize = resizeFor(size, WORKING_MAX_EDGE);
    if (!resize) return photo;
    const small = await render(photo.uri, (context) => context.resize(resize));
    const { uri } = await small.saveAsync({ format: SaveFormat.JPEG, compress: STORED_QUALITY });
    return { ...photo, uri, mimeType: 'image/jpeg', fileName: undefined };
  } catch {
    // Unreadable by the manipulator (unusual format): upload the original rather than failing.
    return photo;
  }
}

/** Turns the card photo 90° clockwise, for sideways photos. */
export async function rotateCardPhoto(uri: string): Promise<string> {
  const rotated = await render(uri, (context) => context.rotate(90));
  return (await rotated.saveAsync({ format: SaveFormat.JPEG, compress: STORED_QUALITY })).uri;
}
