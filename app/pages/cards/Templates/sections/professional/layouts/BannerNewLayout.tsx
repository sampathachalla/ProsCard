import React from 'react';
import { View } from 'react-native';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { Building2 } from 'lucide-react-native';
import { Text } from '@/common/ui/Text';
import { getCardFontFamily } from '../../../cardTheme';
import { ProfessionalTaglineFooter } from '../ProfessionalPieces';
import type { ProfessionalLayoutProps } from '../professional.types';

export function BannerNewLayout({
  boxed,
  sectionBoundsStyle,
  compact,
  cardTheme,
  company,
  spacing,
  executiveDisplayFontSize,
  professionalName,
  executiveRoleFontSize,
  title,
  accreditations,
  showTagline,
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
        boxed ? BOXED_SHADOW_SM : null,
      ]}
    >
      {/* Welcome-styled Company Header Banner */}
      <View
        className="flex-row items-center justify-between px-4 py-2"
        style={{
          backgroundColor: '#1d4ed8',
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(56, 189, 248, 0.35)',
        }}
      >
        <View className="flex-row items-center flex-1 mr-2">
          <Building2 color="#38bdf8" size={compact ? 15 : 17} />
          <Text
            variant="none"
            numberOfLines={1}
            className="ml-2 font-bold text-white text-sm"
            style={{ fontFamily: getCardFontFamily(cardTheme.fontStyle) }}
          >
            {company}
          </Text>
        </View>
        <View className="rounded-full border border-sky-400/40 bg-sky-500/20 px-2 py-0.5">
          <Text variant="none" className="text-[10px] font-bold text-sky-200">
            VERIFIED
          </Text>
        </View>
      </View>

      <View style={{ paddingHorizontal: spacing.horizontal, paddingTop: spacing.tightVertical }}>
        <Text
          variant="none"
          adjustsFontSizeToFit
          minimumFontScale={0.72}
          numberOfLines={1}
          className="font-black text-white"
          style={{
            fontSize: executiveDisplayFontSize,
            fontFamily: getCardFontFamily(cardTheme.fontStyle),
            lineHeight: Math.ceil(executiveDisplayFontSize * 1.12),
          }}
        >
          {professionalName}
        </Text>
        <Text
          variant="none"
          numberOfLines={1}
          className="mt-1 font-bold text-sky-400"
          style={{
            fontSize: executiveRoleFontSize,
            fontFamily: getCardFontFamily(cardTheme.fontStyle),
          }}
        >
          {title}
        </Text>
      </View>

      {accreditations ? (
        <View
          className="self-start rounded-full border px-3 py-0.5"
          style={{
            backgroundColor: 'rgba(56, 189, 248, 0.1)',
            borderColor: 'rgba(56, 189, 248, 0.3)',
            marginHorizontal: spacing.horizontal,
            marginTop: 6,
          }}
        >
          <Text variant="none" className="text-xs font-bold uppercase text-sky-400">
            {accreditations}
          </Text>
        </View>
      ) : null}

      {showTagline ? (
        <ProfessionalTaglineFooter
          compact={compact}
          contentWidth={contentWidth}
          fullCardView={fullCardView}
          horizontalPadding={spacing.horizontal}
          mark="chevron"
          shared={{ ...shared, slots: { ...slots, accent: '#38bdf8', textSecondary: '#94a3b8' } }}
          tagline={tagline}
        />
      ) : null}
    </View>
  );
}
