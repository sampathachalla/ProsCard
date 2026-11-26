import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { ProfessionalSectionRenderer } from '@/pages/cards/Templates/sections/ProfessionalSectionRenderer';
import { ConnectionsSectionRenderer } from '@/pages/cards/Templates/sections/ConnectionsSectionRenderer';
import type { CardDetailField, CardDetailSection } from '@/pages/cards/Templates/cardDetailTemplate';
import { DEFAULT_CARD_THEME } from '@/pages/cards/types/card.types';

// Keep platform modules out of the Node renderer while retaining layout props.
vi.mock('react-native', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-native')>()),
  useWindowDimensions: () => ({ width: 390, height: 844, scale: 1, fontScale: 1 }),
}));
vi.mock('expo-image', () => ({ Image: () => null }));
vi.mock('@/common/ui/MediaImage', () => ({ MediaImage: () => null }));
vi.mock('@/utils/nativeContacts', () => ({ saveDirectlyToNativeContacts: vi.fn() }));
vi.mock('expo-haptics', () => ({
  impactAsync: vi.fn(),
  ImpactFeedbackStyle: { Light: 'light' },
}));
vi.mock('expo-linear-gradient', async () => {
  const { createElement } = await import('react');
  const { View } = await import('react-native');
  return {
    LinearGradient: ({ children, colors, start, end, locations, ...props }:
      React.ComponentProps<typeof import('expo-linear-gradient').LinearGradient>) => {
      const viewProps = { ...props, dataSet: { gradient: JSON.stringify({ colors, start, end, locations }) } };
      return createElement(View, viewProps, children);
    },
  };
});
vi.mock('@expo/vector-icons/FontAwesome6', async () => {
  const { createElement } = await import('react');
  return {
    default: ({ name, color, size }: { name: string; color?: string; size?: number }) =>
      createElement('span', { 'data-icon': name, 'data-color': color, 'data-size': size }),
  };
});
vi.mock('lucide-react-native', async () => {
  const { createElement } = await import('react');
  const names = [
    'AtSign', 'Award', 'Briefcase', 'Building2', 'Camera', 'ExternalLink', 'FileText', 'GitFork',
    'Globe', 'ImageIcon', 'Link2', 'Mail', 'MapPin', 'MessageCircle', 'Play', 'Phone', 'Sparkles', 'UserPlus',
  ];
  return Object.fromEntries(names.map((name) => [name,
    ({ color, size }: { color?: string; size?: number }) =>
      createElement('span', { 'data-icon': name, 'data-color': color, 'data-size': size }),
  ]));
});

const { renderToStaticMarkup } = require('react-dom/server') as {
  renderToStaticMarkup: (element: React.ReactElement) => string;
};

const variants = {
  default: {},
  compact: { compact: true },
  seamless: { compact: true, seamless: true },
  fullCard: { compact: true, fullCardView: true },
  contentDriven: { contentDriven: true },
};

const professionalFields: CardDetailField[] = [
  { id: 'prefix', title: 'Prefix', type: 'text', value: 'Dr.' },
  { id: 'firstName', title: 'First name', type: 'text', value: 'Taylor' },
  { id: 'middleName', title: 'Middle name', type: 'text', value: 'J.' },
  { id: 'lastName', title: 'Last name', type: 'text', value: 'Lee' },
  { id: 'suffix', title: 'Suffix', type: 'text', value: 'Jr.' },
  { id: 'title', title: 'Title', type: 'text', value: 'Design Director' },
  { id: 'company', title: 'Company', type: 'text', value: 'Example Studio' },
  { id: 'accreditations', title: 'Accreditations', type: 'text', value: 'PhD' },
  { id: 'tagline', title: 'Tagline', type: 'text', value: 'Designing tools for people' },
];

const connectionFields: CardDetailField[] = [
  { id: 'email', title: 'Email', type: 'email', value: 'taylor@example.com' },
  { id: 'phone', title: 'Phone', type: 'phone', value: '+1 555 0100' },
  { id: 'website', title: 'Website', type: 'url', value: 'https://example.com' },
  { id: 'address', title: 'Address', type: 'text', value: '10 Example Street' },
  { id: 'linkedin', title: 'LinkedIn', type: 'url', value: 'https://www.linkedin.com/in/example/' },
  { id: 'whatsapp', title: 'WhatsApp', type: 'phone', value: '+1 555 0101' },
];

function snapshotLayouts(
  Renderer: typeof ProfessionalSectionRenderer | typeof ConnectionsSectionRenderer,
  sectionId: 'professional' | 'connections',
  templates: string[],
  modes: Record<string, Record<string, boolean>>,
  filledFields: CardDetailField[],
) {
  describe(sectionId, () => {
    for (const templateId of templates) {
      for (const [mode, variant] of Object.entries(modes)) {
        for (const showEmpty of [false, true]) {
          it([templateId, mode, showEmpty ? 'empty' : 'filled'].join(' / '), () => {
            const section: CardDetailSection = {
              id: sectionId,
              title: sectionId,
              templateId: templateId as CardDetailSection['templateId'],
              fields: showEmpty ? filledFields.map((field) => ({ ...field, value: '' })) : filledFields,
            };
            const markup = renderToStaticMarkup(React.createElement(Renderer, {
              ...variant,
              cardTheme: DEFAULT_CARD_THEME,
              gradient: ['#0a1128', '#2563eb'],
              section,
              showEmpty,
            }));
            expect(markup).toMatchSnapshot();
          });
        }
      }
    }
  });
}

snapshotLayouts(ProfessionalSectionRenderer, 'professional', [
  'classic', 'classic-new', 'spotlight', 'spotlight-new', 'banner', 'banner-new', 'badge', 'badge-new', 'unknown',
], variants, professionalFields);

snapshotLayouts(ConnectionsSectionRenderer, 'connections', [
  'minimal', 'compact', 'compact-new', 'editorial', 'editorial-new', 'spotlight', 'banner', 'banner-new', 'badge', 'classic', 'classic-new', 'unknown',
], { ...variants, homepage: { compact: true, seamless: true, homepagePreview: true } }, connectionFields);
