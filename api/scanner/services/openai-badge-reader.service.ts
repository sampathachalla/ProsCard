import { createChatCompletionClient, type OpenAiClientOptions } from '../../shared/openai.js';
import { CARD_BOUNDS_JSON_SCHEMA, CARD_READER_MODEL, ROTATION_FOR_DIRECTION, toImageDataUrl, type TextDirection } from '../utils/reader-shared.js';
import { HttpError } from '../../src/errors.js';
import { log } from '../../src/logger.js';
import { badgeReadingSchema, type BadgeReading, type ReadCardRequest } from '../utils/scanner.schemas.js';

type ScannedBadgeType = 'event_badge' | 'business_card' | 'other';

export interface BadgeReaderGateway {
  readBadge(input: ReadCardRequest): Promise<BadgeReading>;
}

const contactField = { type: 'string' };

const RESPONSE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['badgeType', 'cardBounds', 'textDirection', 'contact', 'printedEventName'],
  properties: {
    badgeType: { type: 'string', enum: ['event_badge', 'business_card', 'other'] },
    cardBounds: CARD_BOUNDS_JSON_SCHEMA,
    textDirection: { type: 'string', enum: Object.keys(ROTATION_FOR_DIRECTION) },
    printedEventName: contactField,
    contact: {
      type: 'object',
      additionalProperties: false,
      required: ['name', 'title', 'company'],
      properties: { name: contactField, title: contactField, company: contactField },
    },
  },
} as const;

const INSTRUCTIONS = `You read photos of conference or event badges (lanyard name tags) and return structured attendee details.

Rules:
- badgeType:
  - "event_badge": a name tag or conference badge worn at an event (often shows name, company, event branding).
  - "business_card": a traditional business card (use only when clearly not a badge).
  - "other": anything else.
- cardBounds: bounding box as fractions of the image (0 to 1), origin top-left. null if no badge/card visible.
- textDirection: how the main text reads in the image.
- contact: copy only what is printed. name = attendee full name; title = role or attendee type if shown; company = employer or organization on the badge.
- printedEventName: the event or conference name if printed on the badge (e.g. header banner text). "" if not shown.
- Use "" for fields not printed. Never invent details.`;

export class OpenAiBadgeReader implements BadgeReaderGateway {
  private readonly postChatCompletion: ReturnType<typeof createChatCompletionClient>;

  constructor(options: OpenAiClientOptions) {
    this.postChatCompletion = createChatCompletionClient(options);
  }

  async readBadge(input: ReadCardRequest): Promise<BadgeReading> {
    let response: Response;
    const started = Date.now();
    try {
      response = await this.postChatCompletion(() => ({
        model: CARD_READER_MODEL,
        response_format: { type: 'json_schema', json_schema: { name: 'event_badge', strict: true, schema: RESPONSE_SCHEMA } },
        messages: [
          { role: 'system', content: INSTRUCTIONS },
          {
            role: 'user',
            content: [
              { type: 'text', text: 'Read this event badge.' },
              { type: 'image_url', image_url: { url: toImageDataUrl(input), detail: 'high' } },
            ],
          },
        ],
      }));
    } catch (error) {
      const timedOut = error instanceof Error && error.name === 'TimeoutError';
      log('error', 'badge_reader_request_failed', { timedOut, message: error instanceof Error ? error.message : String(error) });
      throw new HttpError(timedOut ? 504 : 502, timedOut ? 'Reading the badge took too long. Please try again.' : 'Could not reach the badge reader.');
    }

    if (!response.ok) {
      log('error', 'badge_reader_rejected', { status: response.status });
      throw new HttpError(502, 'The badge reader could not process this photo.');
    }

    log('info', 'badge_reader_openai', { ms: Date.now() - started, imageKb: Math.round(input.image.length * 0.75 / 1024) });
    let payload: { choices?: { message?: { content?: string | null; refusal?: string | null } }[] };
    try {
      payload = (await response.json()) as typeof payload;
    } catch (error) {
      log('error', 'badge_reader_invalid_response', { message: error instanceof Error ? error.message : String(error) });
      throw new HttpError(502, 'The badge reader returned an unexpected answer.');
    }
    const message = payload.choices?.[0]?.message;
    if (!message?.content || message.refusal) {
      throw new HttpError(422, 'The badge reader could not read this photo.');
    }
    try {
      const { textDirection, badgeType, ...answer } = JSON.parse(message.content) as {
        textDirection?: TextDirection;
        badgeType?: ScannedBadgeType;
      };
      return badgeReadingSchema.parse({
        ...answer,
        isEventBadge: badgeType === 'event_badge',
        rotation: ROTATION_FOR_DIRECTION[textDirection ?? 'upright'] ?? 0,
      });
    } catch {
      log('error', 'badge_reader_invalid_output', { model: CARD_READER_MODEL });
      throw new HttpError(502, 'The badge reader returned an unexpected answer.');
    }
  }
}
