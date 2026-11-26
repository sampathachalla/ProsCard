import type { Props } from './connections.types';
import { useWindowDimensions } from 'react-native';
import { getCardSectionSpacing } from '../cardSectionSpacing';
import { getCardFontFamily, getCardLetterSpacing } from '../../cardTheme';
import { resolveLayoutColorSlots } from '@/utils/cardThemeColor';

/** Floor only — unlike Identity/Professional/Bio, Connections legitimately
 * varies in height with the number of channels a user has added. This just
 * keeps a layout from looking near-collapsed when only 1-2 are present. */
export const CONNECTIONS_MIN_HEIGHT = 110;

export function useConnectionsLayoutMetrics({
  cardMetadata,
  compact = false,
  contentDriven = false,
  cardTheme,
  fullCardView = false,
  gradient,
  homepagePreview = false,
  interactiveActions,
  onSaveContact,
  onShareCard,
  preserveTypeScale = false,
  section,
  seamless = false,
  showEmpty = false,
}: Props) {
  const boxed = compact && !seamless;
  const { width } = useWindowDimensions();
  const spacing = getCardSectionSpacing(width);
  const inFixedCardSlot =
    compact && !contentDriven && (fullCardView || seamless);
  const fontFamily = getCardFontFamily(cardTheme.fontStyle);
  const letterSpacing = getCardLetterSpacing(cardTheme.fontStyle);
  const slots = resolveLayoutColorSlots({
    templateId: section.templateId,
    theme: cardTheme,
  });
  const rawFields = showEmpty
    ? section.fields
    : section.fields.filter(
        (field) => field.value && field.value.trim().length > 0,
      );
  const fields = rawFields;
  const densePreview = compact && fields.length > (inFixedCardSlot ? 3 : 4);
  const compactHomepagePreview = homepagePreview && inFixedCardSlot;
  // Homepage previews have a fixed-height contacts slot. Dense lists need a
  // compact rhythm so the action dock and its bottom inset remain fully visible.
  const fixedSlotFieldGap = inFixedCardSlot
    ? fields.length >= 5
      ? 6
      : 10
    : null;
  const gridTileMinHeight = inFixedCardSlot
    ? densePreview
      ? 44
      : 52
    : compact
      ? 62
      : 94;
  const useTwoColumns = compact || width >= 600;
  /** In the card view the section has a fixed height; rows and tiles grow to
   * fill it (up to a cap, so two contacts don't become giant boxes). */
  const fillSlot = inFixedCardSlot;
  const fillIconBox = compactHomepagePreview ? 28 : densePreview ? 34 : 40;
  const fillIconSize = compactHomepagePreview ? 14 : densePreview ? 16 : 18;

  return {
    boxed,
    slots,
    compact,
    contentDriven,
    fields,
    useTwoColumns,
    showEmpty,
    fillSlot,
    gridTileMinHeight,
    fillIconSize,
    fixedSlotFieldGap,
    compactHomepagePreview,
    spacing,
    fontFamily,
    letterSpacing,
    densePreview,
    width,
    fillIconBox,
    fullCardView,
    interactiveActions,
    onSaveContact,
    cardMetadata,
    onShareCard,
  };
}
