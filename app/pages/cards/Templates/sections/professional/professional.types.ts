import type { CardVisualTheme, ResolvedLayoutSlots } from '../../../types/card.types';
import type { CardDetailSection } from '../../cardDetailTemplate';
import type { useProfessionalLayoutMetrics } from './useProfessionalLayoutMetrics';

export type Props = {
  compact?: boolean;
  cardTheme: CardVisualTheme;
  contentDriven?: boolean;
  fullCardView?: boolean;
  gradient: [string, string];
  section: CardDetailSection;
  seamless?: boolean;
  showEmpty?: boolean;
  walletPass?: boolean;
  interactiveActions?: boolean;
  onSaveContact?: () => void;
};

export type SharedPieceProps = {
  cardTheme: CardVisualTheme;
  slots: ResolvedLayoutSlots;
  compact: boolean;
};

export type ProfessionalLayoutProps = Props & ReturnType<typeof useProfessionalLayoutMetrics>;
