import React from 'react';
import { View } from 'react-native';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { Award, Building2 } from 'lucide-react-native';
import { Text } from '@/common/ui/Text';
import { getCardFontFamily } from '../../../cardTheme';
import { ProfessionalTaglineFooter } from '../ProfessionalPieces';
import type { ProfessionalLayoutProps } from '../professional.types';

export function BadgeNewLayout({
  boxed,
  sectionBoundsStyle,
  contentDriven,
  spacing,
  compact,
  accreditations,
  executiveDisplayFontSize,
  cardTheme,
  professionalName,
  executiveRoleFontSize,
  title,
  company,
  showTagline,
  contentWidth,
  fullCardView,
  shared,
  slots,
  tagline,
}: ProfessionalLayoutProps) {
  return (
    <View
      className={`overflow-hidden border ${boxed ? 'mb-5 rounded-[28px]' : ''}`}
      style={[
        {
          ...sectionBoundsStyle,
          backgroundColor: '#070d1e',
          borderColor: 'rgba(56, 189, 248, 0.25)',
        },
        boxed ? BOXED_SHADOW_SM : null,
      ]}
    >
      <View className={contentDriven ? 'flex-row-reverse' : 'min-h-0 flex-1 flex-row-reverse'}>
        <View
          className="w-[30%] items-center justify-center"
          style={{
            backgroundColor: '#0a1128',
            borderLeftWidth: 1,
            borderLeftColor: 'rgba(56, 189, 248, 0.2)',
            padding: spacing.gap,
          }}
        >
          {/* Online / Active Verified Beacon */}
          <View className="mb-2 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-md shadow-emerald-400/50" />
          <Award color="#38bdf8" size={compact ? 22 : 28} />
          {accreditations ? (
            <Text
              variant="none"
              numberOfLines={2}
              className="mt-1.5 text-center text-[10px] font-bold uppercase text-sky-300"
            >
              {accreditations}
            </Text>
          ) : null}
        </View>

        <View className="min-w-0 flex-1 justify-center p-3">
          <View className="mb-1 self-start rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5">
            <Text variant="none" className="text-[10px] font-bold tracking-wider text-sky-400">
              PRO ID
            </Text>
          </View>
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
          <Text
            variant="none"
            adjustsFontSizeToFit
            minimumFontScale={0.72}
            numberOfLines={2}
            className="mt-0.5 font-bold text-sky-400"
            style={{
              fontSize: executiveRoleFontSize,
              fontFamily: getCardFontFamily(cardTheme.fontStyle),
            }}
          >
            {title}
          </Text>
          <View className="mt-1 flex-row items-center">
            <Building2 color="#94a3b8" size={13} />
            <Text variant="none" numberOfLines={2} className="ml-1 min-w-0 flex-1 text-xs font-semibold text-slate-400">
              {company}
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
          mark="diamond"
          shared={{ ...shared, slots: { ...slots, accent: '#38bdf8', textSecondary: '#94a3b8' } }}
          tagline={tagline}
        />
      ) : null}
    </View>
  );
}
