import React from 'react';
import { View } from 'react-native';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { Award, Building2 } from 'lucide-react-native';
import { Text } from '@/common/ui/Text';
import { getCardFontFamily } from '../../../cardTheme';
import { ProfessionalName, ProfessionalTaglineFooter } from '../ProfessionalPieces';
import { getResponsiveSingleLineFontSize } from '@/utils/cardTextLayout';
import type { ProfessionalLayoutProps } from '../professional.types';

export function BadgeLayout({
  boxed,
  sectionBoundsStyle,
  slots,
  contentDriven,
  spacing,
  compact,
  cardTheme,
  accreditations,
  shared,
  viewportWidth,
  professionalName,
  credentialCompanyFontSize,
  company,
  title,
  showTagline,
  contentWidth,
  fullCardView,
  tagline,
}: ProfessionalLayoutProps) {
  return (
    <View
      className={`overflow-hidden border ${boxed ? 'mb-5 rounded-[28px]' : ''}`}
      style={[
        {
          ...sectionBoundsStyle,
          backgroundColor: slots.surface,
          borderBottomWidth: 0,
          borderColor: slots.highlight,
        },
        boxed ? BOXED_SHADOW_SM : null,
      ]}
    >
      <View className={contentDriven ? 'flex-row-reverse' : 'min-h-0 flex-1 flex-row-reverse'}>
        <View
          className="w-[30%] items-center justify-center"
          style={{
            backgroundColor: slots.surface,
            paddingHorizontal: spacing.gap,
            paddingVertical: spacing.tightVertical,
          }}
        >
          <View
            className={`${compact ? 'size-10' : 'size-12'} items-center justify-center rounded-full`}
            style={{ backgroundColor: `${slots.accent}18` }}
          >
            <Award color={slots.accent} size={compact ? 26 : 30} />
          </View>
          <Text
            variant="none"
            adjustsFontSizeToFit
            minimumFontScale={0.72}
            numberOfLines={2}
            className="mt-2 self-stretch text-center text-sm font-bold uppercase"
            style={{
              color: slots.accent,
              fontFamily: getCardFontFamily(cardTheme.fontStyle),
              textAlign: 'center',
            }}
          >
            {accreditations || 'Credentials'}
          </Text>
        </View>
        <View
          className="flex-1 justify-center"
          style={{
            paddingHorizontal: spacing.horizontal,
            paddingVertical: spacing.tightVertical,
          }}
        >
          <ProfessionalName
            {...shared}
            emphasized
            fontSize={getResponsiveSingleLineFontSize(
              viewportWidth * 0.7 - (compact ? 32 : 48),
              professionalName.length,
              compact ? 22 : 26,
              compact ? 26 : 32,
              0.48,
            )}
            name={professionalName}
            numberOfLines={2}
          />
          <View className="mt-1 flex-row items-center">
            <Building2 color={slots.textSecondary} size={14} />
            <Text
              variant="none"
              adjustsFontSizeToFit
              minimumFontScale={0.72}
              numberOfLines={2}
              className="ml-2 flex-1 font-semibold"
              style={{
                color: slots.textSecondary,
                fontFamily: getCardFontFamily(cardTheme.fontStyle),
                fontSize: credentialCompanyFontSize,
                lineHeight: Math.ceil(credentialCompanyFontSize * 1.2),
              }}
            >
              {company}
            </Text>
          </View>
          <View
            className="mt-2 max-w-full self-start rounded-full border px-3 py-1.5"
            style={{
              backgroundColor: `${slots.accent}0D`,
              borderColor: `${slots.accent}35`,
            }}
          >
            <Text
              variant="none"
              adjustsFontSizeToFit
              minimumFontScale={0.72}
              numberOfLines={1}
              className="font-bold"
              style={{
                color: slots.textSecondary,
                fontFamily: getCardFontFamily(cardTheme.fontStyle),
                fontSize: compact ? 16 : 18,
              }}
            >
              {title}
            </Text>
          </View>
        </View>
      </View>
      {showTagline ? (
        <ProfessionalTaglineFooter
          compact={compact}
          contentWidth={contentWidth}
          fullCardView={fullCardView}
          horizontalPadding={spacing.horizontal}
          mark="star"
          shared={shared}
          tagline={tagline}
        />
      ) : null}
    </View>
  );
}
