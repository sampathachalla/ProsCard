import React from 'react';
import { View } from 'react-native';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { Text } from '@/common/ui/Text';
import { getCardFontFamily, getCardLetterSpacing } from '../../../cardTheme';
import { Building2 } from 'lucide-react-native';
import { ProfessionalTaglineFooter } from '../ProfessionalPieces';
import type { ProfessionalLayoutProps } from '../professional.types';

export function ClassicLayout({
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
}: ProfessionalLayoutProps) {
  return (
    <View
      className={`justify-start ${contentDriven ? '' : 'overflow-hidden'} ${boxed ? 'mb-5 rounded-[28px] border' : ''}`}
      style={[
        {
          ...sectionBoundsStyle,
          backgroundColor: slots.surface,
          borderColor: slots.highlight,
          paddingBottom: showTagline ? 0 : inFixedCardSlot ? Math.max(spacing.vertical, 12) : spacing.tightVertical,
          paddingHorizontal: 0,
          paddingTop: 0,
        },
        boxed ? BOXED_SHADOW_SM : null,
      ]}
    >
      <View
        style={{
          paddingHorizontal: spacing.horizontal,
          paddingTop: spacing.tightVertical,
        }}
      >
        <Text
          variant="none"
          adjustsFontSizeToFit
          minimumFontScale={0.72}
          numberOfLines={1}
          className="font-black"
          style={{
            color: slots.textPrimary,
            fontSize: executiveDisplayFontSize,
            fontFamily: getCardFontFamily(cardTheme.fontStyle),
            letterSpacing: getCardLetterSpacing(cardTheme.fontStyle),
            lineHeight: Math.ceil(executiveDisplayFontSize * 1.12),
          }}
        >
          {professionalName}
        </Text>
        <View className="mt-2 flex-row items-center">
          <View className="min-w-0 flex-1">
            <Text
              variant="none"
              adjustsFontSizeToFit
              minimumFontScale={0.75}
              numberOfLines={1}
              className="font-bold"
              style={{
                color: slots.textPrimary,
                fontFamily: getCardFontFamily(cardTheme.fontStyle),
                fontSize: executiveRoleFontSize,
                lineHeight: Math.ceil(executiveRoleFontSize * 1.2),
              }}
            >
              {title}
            </Text>
            <View className="mt-0.5 flex-row items-center">
              <Building2 color={slots.textSecondary} size={compact ? 14 : 16} />
              <Text
                variant="none"
                adjustsFontSizeToFit
                minimumFontScale={0.75}
                numberOfLines={1}
                className="ml-1.5 flex-1 font-semibold"
                style={{
                  color: slots.textSecondary,
                  fontFamily: getCardFontFamily(cardTheme.fontStyle),
                  fontSize: compact ? 16 : 18,
                  lineHeight: compact ? 20 : 22,
                }}
              >
                {company}
              </Text>
            </View>
          </View>
        </View>
      </View>
      {showTagline ? (
        <ProfessionalTaglineFooter
          compact={compact}
          contentWidth={contentWidth}
          fullCardView={fullCardView}
          horizontalPadding={spacing.horizontal}
          mark="quote"
          shared={shared}
          tagline={tagline}
        />
      ) : null}
      {accreditations ? (
        <View
          className="self-start rounded-full border px-3 py-1"
          style={{
            backgroundColor: `${slots.accent}0D`,
            borderColor: `${slots.accent}35`,
            marginBottom: spacing.tightVertical,
            marginHorizontal: spacing.horizontal,
            marginTop: showTagline ? 2 : 8,
          }}
        >
          <Text
            variant="none"
            adjustsFontSizeToFit
            minimumFontScale={0.72}
            numberOfLines={1}
            className="text-xs font-bold uppercase"
            style={{
              color: slots.accent,
              fontFamily: getCardFontFamily(cardTheme.fontStyle),
            }}
          >
            {accreditations}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
