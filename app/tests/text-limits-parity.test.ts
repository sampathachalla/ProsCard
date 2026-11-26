import { expect, it } from 'vitest';
import { CARD_TEXT_LIMITS, CONTACT_TEXT_LIMITS } from '@/utils/cardTextLayout';
import {
  CARD_TEXT_LIMITS as API_CARD_TEXT_LIMITS,
  CONTACT_TEXT_LIMITS as API_CONTACT_TEXT_LIMITS,
} from '../../api/shared/card-text-limits';

it('keeps the app and API card text limits in sync', () => {
  expect(CARD_TEXT_LIMITS).toEqual(API_CARD_TEXT_LIMITS);
});

it('keeps the app and API contact text limits in sync', () => {
  expect(CONTACT_TEXT_LIMITS).toEqual(API_CONTACT_TEXT_LIMITS);
});
