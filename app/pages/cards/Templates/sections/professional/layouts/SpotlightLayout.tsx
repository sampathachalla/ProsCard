import React from 'react';
import { View } from 'react-native';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { ProfessionalName, ProfessionalTaglineFooter } from '../ProfessionalPieces';
import { Building2 } from 'lucide-react-native';
import { Text } from '@/common/ui/Text';
import { getCardFontFamily } from '../../../cardTheme';
import type { ProfessionalLayoutProps } from '../professional.types';

export function SpotlightLayout({
  boxed,
  sectionBoundsStyle,
  slots,
  showTagline,
  spacing,
  shared,
  responsiveNameFontSize,
  professionalName,
  cardTheme,
  enterpriseCompanyFontSize,
  company,
  title,
  accreditations,
  compact,
  contentWidth,
  fullCardView,
  tagline,
}: ProfessionalLayoutProps) {
  return (
    <View
      className={`overflow-hidden ${boxed ? 'mb-5 rounded-[28px] border' : ''}`}
      style={[
          {
            ...sectionBoundsStyle,
            backgroundColor: slots.surface,
            borderColor: slots.highlight,
          },
        boxed ? BOXED_SHADOW_SM : null,
      ]}
    >
      <View
        className={showTagline ? 'justify-start' : 'flex-1 justify-start'}
        style={{
          paddingHorizontal: spacing.horizontal,
          paddingVertical: spacing.tightVertical,
        }}
      >
        <View className="items-center">
          <ProfessionalName
            {...shared}
            align="center"
            emphasized
            fontSize={responsiveNameFontSize}
            name={professionalName}
            numberOfLines={1}
          />
          <View className="mt-0.5 max-w-full flex-row items-center justify-center">
            <Building2 color={slots.textSecondary} size={14} />
            <Text
              variant="none"
              adjustsFontSizeToFit
              minimumFontScale={0.72}
              numberOfLines={1}
              className="ml-2 font-semibold"
              style={{
                color: slots.textSecondary,
                fontFamily: getCardFontFamily(cardTheme.fontStyle),
                fontSize: enterpriseCompanyFontSize,
                lineHeight: Math.ceil(enterpriseCompanyFontSize * 1.2),
                flexShrink: 1,
                textAlign: 'center',
              }}
            >
              {company}
            </Text>
          </View>
        </View>
        <View className="mt-3 flex-row flex-wrap items-center justify-between gap-y-1.5">
          <View
            className="max-w-full rounded-full border px-3 py-1.5"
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
              className="text-sm font-bold"
              style={{
                color: slots.textSecondary,
                fontFamily: getCardFontFamily(cardTheme.fontStyle),
              }}
            >
              {title}
            </Text>
          </View>
          {accreditations ? (
            <View
              className="max-w-full rounded-full border px-3 py-1.5"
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
                className="text-right text-xs font-bold"
                style={{ color: slots.accent }}
              >
                {accreditations}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
      {showTagline ? (
        <ProfessionalTaglineFooter
          centered
          compact={compact}
          contentWidth={contentWidth}
          fullCardView={fullCardView}
          horizontalPadding={spacing.horizontal}
          mark="diamond"
          shared={shared}
          tagline={tagline}
        />
      ) : null}
    </View>
  );
}
