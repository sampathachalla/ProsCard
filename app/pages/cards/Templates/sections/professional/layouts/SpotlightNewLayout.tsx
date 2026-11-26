import React from 'react';
import { View } from 'react-native';
import { BOXED_SHADOW_MD } from '../../SectionSharedComponents';
import { Text } from '@/common/ui/Text';
import { getCardFontFamily } from '../../../cardTheme';
import { ProfessionalTaglineFooter } from '../ProfessionalPieces';
import type { ProfessionalLayoutProps } from '../professional.types';

export function SpotlightNewLayout({
  boxed,
  sectionBoundsStyle,
  spacing,
  cardTheme,
  company,
  title,
  executiveDisplayFontSize,
  professionalName,
  accreditations,
  showTagline,
  compact,
  contentWidth,
  fullCardView,
  shared,
  slots,
  tagline,
}: ProfessionalLayoutProps) {
  return (
    <View
      className={`overflow-hidden ${boxed ? 'mb-5 rounded-[28px] border' : ''}`}
      style={[
        {
          ...sectionBoundsStyle,
          backgroundColor: '#070d1e',
          borderColor: 'rgba(56, 189, 248, 0.25)',
        },
        boxed ? BOXED_SHADOW_MD : null,
      ]}
    >
      <View style={{ alignItems: 'stretch', flex: 1, flexDirection: 'row', minHeight: 0 }}>
        {/* Left Welcome Split Column */}
        <View
          style={{
            alignItems: 'center',
            backgroundColor: '#0a1128',
            borderRightWidth: 1,
            borderRightColor: 'rgba(56, 189, 248, 0.2)',
            justifyContent: 'center',
            paddingHorizontal: spacing.gap,
            paddingVertical: spacing.tightVertical,
            width: '38%',
          }}
        >
          <View className="mb-1 rounded-full border border-sky-400/25 bg-sky-500/10 px-2 py-0.5">
            <Text variant="none" className="text-[9px] font-bold tracking-wider text-sky-400 uppercase">
              ENTERPRISE
            </Text>
          </View>
          <Text
            variant="none"
            adjustsFontSizeToFit
            minimumFontScale={0.72}
            numberOfLines={2}
            className="text-center font-extrabold text-white text-sm"
            style={{ fontFamily: getCardFontFamily(cardTheme.fontStyle) }}
          >
            {company}
          </Text>
          <View className="my-1.5 h-0.5 w-6 rounded-full bg-sky-400" />
          <Text
            variant="none"
            adjustsFontSizeToFit
            minimumFontScale={0.72}
            numberOfLines={2}
            className="text-center font-semibold text-sky-300 text-xs"
            style={{ fontFamily: getCardFontFamily(cardTheme.fontStyle) }}
          >
            {title}
          </Text>
        </View>

        {/* Right Welcome Column */}
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            paddingHorizontal: spacing.horizontal,
            paddingVertical: spacing.tightVertical,
          }}
        >
          <Text
            variant="none"
            adjustsFontSizeToFit
            minimumFontScale={0.72}
            numberOfLines={2}
            className="font-black text-white"
            style={{
              fontSize: executiveDisplayFontSize,
              fontFamily: getCardFontFamily(cardTheme.fontStyle),
            }}
          >
            {professionalName}
          </Text>
          {accreditations ? (
            <View
              className="mt-1.5 max-w-full self-start rounded-full border border-sky-400/30 bg-sky-500/10 px-2 py-0.5"
            >
              <Text variant="none" className="text-[10px] font-bold text-sky-400 uppercase">
                {accreditations}
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      {showTagline ? (
        <ProfessionalTaglineFooter
          compact={compact}
          contentWidth={contentWidth}
          fullCardView={fullCardView}
          horizontalPadding={spacing.horizontal}
          mark="star"
          shared={{ ...shared, slots: { ...slots, accent: '#38bdf8', textSecondary: '#94a3b8' } }}
          tagline={tagline}
        />
      ) : null}
    </View>
  );
}
