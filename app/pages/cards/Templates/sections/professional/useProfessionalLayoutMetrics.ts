import type { Props } from './professional.types';
import { useWindowDimensions } from 'react-native';
import {
  getEffectiveCardContentWidth,
  fitTaglineToViewport,
  getResponsiveSingleLineFontSize,
  fitAccreditationsToViewport,
  fitCardText,
  CARD_TEXT_LIMITS,
  fitProfessionalName,
} from '@/utils/cardTextLayout';
import { useState } from 'react';
import { getCardSectionSpacing } from '../cardSectionSpacing';
import { resolveLayoutColorSlots } from '@/utils/cardThemeColor';

/** Shared minimum height across all 12 layouts so switching between them
 * (with or without an optional tagline) never visibly jumps in size. */
export const PROFESSIONAL_MIN_HEIGHT = 160;

export function useProfessionalLayoutMetrics({
  compact = false,
  cardTheme,
  contentDriven = false,
  fullCardView = false,
  gradient,
  section,
  seamless = false,
  showEmpty = false,
  walletPass = false,
  interactiveActions,
}: Props) {
  const { height: viewportHeight, width: viewportWidth } = useWindowDimensions();
  const contentWidth = getEffectiveCardContentWidth(viewportWidth);
  const [companyFocusMeasuredHeight, setCompanyFocusMeasuredHeight] = useState(0);
  const spacing = getCardSectionSpacing(viewportWidth);
  const boxed = compact && !seamless;
  const getVal = (id: string) => section.fields.find((item) => item.id === id)?.value?.trim() || '';
  const tagline = fitTaglineToViewport(getVal('tagline'), viewportWidth);
  const singleLineTaglineFontSize = getResponsiveSingleLineFontSize(
    viewportWidth - (compact ? 32 : 48),
    tagline.length,
    16,
    26,
    0.5,
  );
  /** Wallet pass = section 2 core fields only (no tagline / bio-style quote). */
  const showTagline = !walletPass && Boolean(tagline);
  const accreditations = fitAccreditationsToViewport(getVal('accreditations'), viewportWidth);
  const title = fitCardText(getVal('title') || (showEmpty ? 'Job Title' : 'Professional Title'), CARD_TEXT_LIMITS.title);
  const company = fitCardText(getVal('company') || (showEmpty ? 'Company Name' : 'Company / Organization'), CARD_TEXT_LIMITS.company);
  const prefix = getVal('prefix');
  const suffix = getVal('suffix');
  const coreName = fitProfessionalName({
    firstName: getVal('firstName'),
    middleName: getVal('middleName'),
    lastName: getVal('lastName'),
  });
  const fullName = fitProfessionalName({
    prefix,
    firstName: getVal('firstName'),
    middleName: getVal('middleName'),
    lastName: getVal('lastName'),
    suffix,
  });
  const professionalName = fullName || fitCardText(showEmpty ? 'Professional Name' : title, CARD_TEXT_LIMITS.professionalName);
  const corporateNameText = coreName || (showEmpty ? 'Professional Name' : professionalName);
  const corporateLeftWidth = viewportWidth * 0.64 - (compact ? 24 : 32);
  const corporateRightWidth = viewportWidth * 0.36 - (compact ? 24 : 32);
  const corporateNameFontSize = getResponsiveSingleLineFontSize(
    corporateLeftWidth,
    corporateNameText.length,
    20,
    34,
    0.48,
  );
  const corporateTitleFontSize = getResponsiveSingleLineFontSize(corporateRightWidth, title.length, 16, 28, 0.68);
  const corporateCompanyFontSize = getResponsiveSingleLineFontSize(
    corporateRightWidth - 18,
    company.length,
    14,
    24,
    0.68,
  );
  const slots = resolveLayoutColorSlots({
    templateId: section.templateId,
    theme: cardTheme,
  });
  const shared = { cardTheme, compact, slots };
  const inFixedCardSlot = compact && !contentDriven && (fullCardView || seamless);
  const homePreview = compact && seamless && !fullCardView;
  const sectionBoundsStyle = contentDriven
    ? ({ width: '100%' } as const)
    : compact
      ? ({
          flexShrink: 1,
          height: '100%',
          maxHeight: '100%',
          minHeight: 0,
          overflow: 'hidden',
          width: '100%',
        } as const)
      : ({ minHeight: PROFESSIONAL_MIN_HEIGHT } as const);
  const homeFillStyle = homePreview
    ? ({ ...sectionBoundsStyle, flex: 1 } as const)
    : compact
      ? sectionBoundsStyle
      : undefined;
  const homeCenterStyle = homePreview ? ({ justifyContent: 'center', alignItems: 'center' } as const) : undefined;

  const responsiveNameFontSize = getResponsiveSingleLineFontSize(
    viewportWidth - (compact ? 40 : 56),
    professionalName.length,
    compact ? 20 : 24,
    compact ? 30 : 36,
    0.52,
  );
  const companyFocusTextWidth = viewportWidth - (compact ? 32 : 48);
  const companyFocusSlotBudget = Math.max(
    52,
    (companyFocusMeasuredHeight || Math.round(viewportHeight * 0.075)) - (compact ? 0 : spacing.tightVertical * 2),
  );
  const fitCompanyFocusSize = (size: number, share: number, lineHeightRatio: number) =>
    compact ? Math.min(size, Math.max(11, Math.floor((companyFocusSlotBudget * share) / lineHeightRatio))) : size;
  const companyFocusNameShare = showTagline ? 0.24 : 0.3;
  const companyFocusAccreditationShare = showTagline ? 0.16 : 0.2;
  const companyFocusTitleShare = showTagline ? 0.18 : 0.22;
  const companyFocusNameFontSize = fitCompanyFocusSize(
    getResponsiveSingleLineFontSize(
      companyFocusTextWidth,
      professionalName.length,
      compact ? 18 : 28,
      compact ? 23 : 38,
      0.5,
    ),
    companyFocusNameShare,
    1.05,
  );
  const companyFocusAccreditationFontSize = fitCompanyFocusSize(
    getResponsiveSingleLineFontSize(
      companyFocusTextWidth * 0.68,
      Math.max(accreditations.length, 1),
      compact ? 13 : 15,
      compact ? 16 : 20,
      0.55,
    ),
    companyFocusAccreditationShare,
    1.1,
  );
  const companyFocusCompanyFontSize = fitCompanyFocusSize(
    getResponsiveSingleLineFontSize(
      companyFocusTextWidth - (compact ? 28 : 44),
      company.length,
      compact ? 21 : 26,
      compact ? 28 : 40,
      0.56,
    ),
    0.28,
    1.05,
  );
  const companyFocusTitleFontSize = fitCompanyFocusSize(
    getResponsiveSingleLineFontSize(
      companyFocusTextWidth * 0.72,
      title.length,
      compact ? 14 : 18,
      compact ? 17 : 26,
      0.52,
    ),
    companyFocusTitleShare,
    1.1,
  );
  const credentialCompanyFontSize = getResponsiveSingleLineFontSize(
    viewportWidth - (compact ? 68 : 92),
    company.length,
    compact ? 16 : 18,
    compact ? 18 : 22,
    0.58,
  );
  const enterpriseCompanyFontSize = getResponsiveSingleLineFontSize(
    viewportWidth - (compact ? 64 : 88),
    company.length,
    compact ? 18 : 22,
    compact ? 22 : 26,
    0.58,
  );

  const executiveDisplayFontSize = getResponsiveSingleLineFontSize(
    viewportWidth - (compact ? 40 : 56),
    professionalName.length,
    compact ? 22 : 28,
    compact ? 26 : 34,
    0.48,
  );
  const executiveRoleFontSize = compact ? 17 : 18;

  return {
    contentDriven,
    boxed,
    sectionBoundsStyle,
    slots,
    showTagline,
    inFixedCardSlot,
    spacing,
    executiveDisplayFontSize,
    cardTheme,
    professionalName,
    executiveRoleFontSize,
    title,
    compact,
    company,
    contentWidth,
    fullCardView,
    shared,
    tagline,
    accreditations,
    responsiveNameFontSize,
    enterpriseCompanyFontSize,
    companyFocusNameFontSize,
    companyFocusAccreditationFontSize,
    companyFocusCompanyFontSize,
    companyFocusTitleFontSize,
    setCompanyFocusMeasuredHeight,
    viewportWidth,
    credentialCompanyFontSize,
    showEmpty,
  };
}
