import { SaveFormat } from 'expo-image-manipulator';
import { apiRequest } from '@/services/api/client';
import type { CapturedCard, ProcessedCard } from '../types/scanner.types';
import { READER_MAX_EDGE, cropToBounds, orientedSize, render, resizeFor, straightenOnDevice, type Size } from '../Utils/scanImage';
import type { BadgeReading } from '../types/badge.types';

async function requestBadgeReading(uri: string, size: Size): Promise<BadgeReading> {
  const resize = resizeFor(size, READER_MAX_EDGE);
  const small = await render(uri, (context) => {
    if (resize) context.resize(resize);
  });
  const { base64 } = await small.saveAsync({ format: SaveFormat.JPEG, compress: 0.7, base64: true });
  if (!base64) throw new Error('Could not prepare the photo.');
  return apiRequest<BadgeReading>('/scanner/read-badge', {
    method: 'POST',
    body: { image: base64, mimeType: 'image/jpeg' },
    timeoutMs: 90_000,
  });
}

/** Reads an event badge photo and crops it when possible. */
export async function readBadgePhoto(captured: CapturedCard): Promise<{ card: ProcessedCard; reading: BadgeReading }> {
  const card: ProcessedCard = (!captured.edgeDetected && (await straightenOnDevice(captured))) || captured;
  const size = await orientedSize(card.uri);
  const reading = await requestBadgeReading(card.uri, size);
  if (card.edgeDetected || !reading.isEventBadge || !reading.cardBounds) return { card, reading };
  const uri = await cropToBounds(card.uri, size, reading.cardBounds, reading.rotation);
  return {
    card: { ...card, uri, originalUri: card.uri, autoCropped: true, mimeType: 'image/jpeg', fileName: undefined },
    reading,
  };
}
