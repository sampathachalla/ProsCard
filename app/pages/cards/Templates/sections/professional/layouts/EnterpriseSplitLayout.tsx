import React from 'react';
import { getResponsiveSingleLineFontSize } from '@/utils/cardTextLayout';
import { View } from 'react-native';
import { BOXED_SHADOW_MD } from '../../SectionSharedComponents';
import { Text } from '@/common/ui/Text';
import { getCardFontFamily, getCardLetterSpacing } from '../../../cardTheme';
import { ProfessionalTaglineFooter } from '../ProfessionalPieces';
import type { ProfessionalLayoutProps } from '../professional.types';

export function EnterpriseSplitLayout({
  professionalName,
  spacing,
  viewportWidth,
  compact,
  title,
  company,
  boxed,
  sectionBoundsStyle,
  slots,
  cardTheme,
  accreditations,
  showTagline,
  showEmpty,
  contentWidth,
  fullCardView,
  shared,
  tagline,
}: ProfessionalLayoutProps) {
  // Enterprise Split (spotlight in fixed card slots) / default fallback
  const spotlightName = professionalName;
  const bandPadding = spacing.tightVertical + 2;
  const spotlightRightWidth = viewportWidth * 0.58 - spacing.horizontal * 2;
  const spotlightNameFontSize = getResponsiveSingleLineFontSize(
    spotlightRightWidth,
    spotlightName.length,
    compact ? 22 : 26,
    compact ? 26 : 32,
    0.48,
  );
  const spotlightLeftWidth = viewportWidth * 0.34 - spacing.gap * 2;
  const spotlightTitleFontSize = getResponsiveSingleLineFontSize(
    spotlightLeftWidth,
    title.length,
    compact ? 16 : 18,
    compact ? 18 : 22,
    0.55,
  );
  const spotlightCompanyFontSize = getResponsiveSingleLineFontSize(
    spotlightLeftWidth,
    company.length,
    compact ? 18 : 20,
    compact ? 22 : 26,
    0.5,
  );

  return (
    <View
      className={`overflow-hidden ${boxed ? 'mb-5 rounded-[28px] border' : ''}`}
      style={[
        {
          ...sectionBoundsStyle,
          backgroundColor: slots.surface,
          borderColor: boxed ? slots.accent : undefined,
        },
        boxed ? BOXED_SHADOW_MD : null,
      ]}
    >
      <View style={{ alignItems: 'stretch', flex: 1, flexDirection: 'row', minHeight: 0 }}>
        <View
          style={{
            alignItems: 'center',
            backgroundColor: `${slots.accent}12`,
            justifyContent: 'center',
            paddingHorizontal: spacing.gap,
            paddingVertical: bandPadding,
            width: '38%',
          }}
        >
          <Text
            variant="none"
            adjustsFontSizeToFit
            maxFontSizeMultiplier={1}
            minimumFontScale={0.72}
            numberOfLines={1}
            className="text-center font-extrabold"
            style={{
              color: slots.textPrimary,
              fontFamily: getCardFontFamily(cardTheme.fontStyle),
              fontSize: spotlightCompanyFontSize,
              lineHeight: Math.ceil(spotlightCompanyFontSize * 1.1),
            }}
          >
            {company}
          </Text>
          <View
            style={{
              backgroundColor: slots.accent,
              borderRadius: 999,
              height: 2,
              marginVertical: 4,
              width: 28,
            }}
          />
          <Text
            variant="none"
            adjustsFontSizeToFit
            maxFontSizeMultiplier={1}
            minimumFontScale={0.72}
            numberOfLines={2}
            className="text-center font-semibold"
            style={{
              color: slots.textSecondary,
              fontFamily: getCardFontFamily(cardTheme.fontStyle),
              fontSize: spotlightTitleFontSize,
              lineHeight: Math.ceil(spotlightTitleFontSize * 1.15),
              textAlign: 'center',
            }}
          >
            {title}
          </Text>
        </View>

        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            minWidth: 0,
            paddingHorizontal: spacing.horizontal,
            paddingVertical: bandPadding,
          }}
        >
          <Text
            variant="none"
            adjustsFontSizeToFit
            maxFontSizeMultiplier={1}
            minimumFontScale={0.62}
            numberOfLines={1}
            className="font-black"
            style={{
              color: slots.textPrimary,
              fontFamily: getCardFontFamily(cardTheme.fontStyle),
              fontSize: spotlightNameFontSize,
              letterSpacing: getCardLetterSpacing(cardTheme.fontStyle),
              lineHeight: Math.ceil(spotlightNameFontSize * 1.1),
            }}
          >
            {spotlightName}
          </Text>
          {accreditations ? (
            <Text
              variant="none"
              adjustsFontSizeToFit
              maxFontSizeMultiplier={1}
              minimumFontScale={0.7}
              numberOfLines={1}
              className="text-right text-[11px] font-bold"
              style={{
                color: slots.accent,
                fontFamily: getCardFontFamily(cardTheme.fontStyle),
                marginTop: 4,
                textAlign: 'right',
              }}
            >
              {accreditations}
            </Text>
          ) : null}
        </View>
      </View>

      {showTagline || showEmpty ? (
        <ProfessionalTaglineFooter
          compact={compact}
          contentWidth={contentWidth}
          fullCardView={fullCardView}
          horizontalPadding={spacing.horizontal}
          mark="diamond"
          shared={shared}
          tagline={showTagline ? tagline : 'Professional tagline'}
        />
      ) : null}

    </View>
  );
}
