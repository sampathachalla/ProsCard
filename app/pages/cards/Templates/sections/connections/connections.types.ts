import type { CardVisualTheme } from '../../../types/card.types';
import type { CardDetailSection } from '../../cardDetailTemplate';
import type { useConnectionsLayoutMetrics } from './useConnectionsLayoutMetrics';
import type { createConnectionActions } from './connectionActions';

export type Props = {
  cardMetadata?: {
    name?: string;
    title?: string;
    company?: string;
    id?: string;
  };
  compact?: boolean;
  contentDriven?: boolean;
  cardTheme: CardVisualTheme;
  fullCardView?: boolean;
  gradient: [string, string];
  homepagePreview?: boolean;
  interactiveActions?: boolean;
  onSaveContact?: () => void;
  onShareCard?: () => void;
  preserveTypeScale?: boolean;
  section: CardDetailSection;
  seamless?: boolean;
  showEmpty?: boolean;
};

/** Directory-style presentation: a small channel label ("Email", "LinkedIn")
 * paired with the actual stored value — not a templated sentence. */
export type ConnectionPresentation = {
  label: string;
  value: string;
};

export type ConnectionsLayoutProps = Props & ReturnType<typeof useConnectionsLayoutMetrics> & ReturnType<typeof createConnectionActions>;
