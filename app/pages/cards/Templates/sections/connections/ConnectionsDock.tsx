import React from 'react';
import { ConnectionsBottomDock } from '../ConnectionsBottomDock';
import type { ConnectionsLayoutProps } from './connections.types';

type ConnectionsDockProps = Pick<ConnectionsLayoutProps, 'fullCardView' | 'slots' | 'compact' | 'interactiveActions' | 'fontFamily' | 'letterSpacing' | 'handleSaveContact' | 'handleShareCard' | 'compactHomepagePreview'>;

export function ConnectionsDock({
  fullCardView,
  slots,
  compact,
  interactiveActions,
  fontFamily,
  letterSpacing,
  handleSaveContact,
  handleShareCard,
  compactHomepagePreview,
}: ConnectionsDockProps) {
  if (!fullCardView) return null;
  return (
    <ConnectionsBottomDock
      accentColor={slots.accent}
      compact={compact}
      disabled={interactiveActions === false}
      fontFamily={fontFamily}
      letterSpacing={letterSpacing}
      onSaveContact={handleSaveContact}
      onShareCard={handleShareCard}
      previewCompact={compactHomepagePreview}
      surfaceColor={slots.surface}
      textColor={slots.textPrimary}
    />
  );
}
