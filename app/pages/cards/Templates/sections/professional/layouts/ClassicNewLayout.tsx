import React from 'react';
import { View } from 'react-native';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { Text } from '@/common/ui/Text';
import { getCardFontFamily, getCardLetterSpacing } from '../../../cardTheme';
import { Building2 } from 'lucide-react-native';
import { ProfessionalTaglineFooter } from '../ProfessionalPieces';
import type { ProfessionalLayoutProps } from '../professional.types';

export function ClassicNewLayout({
  boxed,
  sectionBoundsStyle,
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
  slots,
  tagline,
  accreditations,
}: ProfessionalLayoutProps) {
  return (
    <View
      className={`justify-start overflow-hidden ${boxed ? 'mb-5 rounded-[28px] border' : ''}`}
      style={[
        {
          ...sectionBoundsStyle,
          backgroundColor: '#070d1e',
          borderColor: 'rgba(56, 189, 248, 0.25)',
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
        {/* Welcome Style Tracking Badge */}
        <View className="mb-2 self-start rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1">
          <Text
            variant="none"
            className="text-[11px] font-bold tracking-wider text-sky-400 uppercase"
          >
            EXECUTIVE
          </Text>
        </View>
        <Text
          variant="none"
          adjustsFontSizeToFit
          minimumFontScale={0.72}
          numberOfLines={1}
          className="font-black text-white"
          style={{
            color: '#ffffff',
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
                color: '#38bdf8',
                fontFamily: getCardFontFamily(cardTheme.fontStyle),
                fontSize: executiveRoleFontSize,
                lineHeight: Math.ceil(executiveRoleFontSize * 1.2),
              }}
            >
              {title}
            </Text>
            <View className="mt-0.5 flex-row items-center">
              <Building2 color="#94a3b8" size={compact ? 14 : 16} />
              <Text
                variant="none"
                adjustsFontSizeToFit
                minimumFontScale={0.75}
                numberOfLines={1}
                className="ml-1.5 flex-1 font-semibold"
                style={{
                  color: '#94a3b8',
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
        <View
          style={{
            borderTopWidth: 1,
            borderTopColor: 'rgba(56, 189, 248, 0.15)',
            marginTop: 8,
            paddingTop: 4,
          }}
        >
          <ProfessionalTaglineFooter
            compact={compact}
            contentWidth={contentWidth}
            fullCardView={fullCardView}
            horizontalPadding={spacing.horizontal}
            mark="quote"
            shared={{ ...shared, slots: { ...slots, accent: '#38bdf8', textSecondary: '#94a3b8' } }}
            tagline={tagline}
          />
        </View>
      ) : null}
      {accreditations ? (
        <View
          className="self-start rounded-full border px-3 py-1"
          style={{
            backgroundColor: 'rgba(56, 189, 248, 0.1)',
            borderColor: 'rgba(56, 189, 248, 0.3)',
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
            className="text-xs font-bold uppercase text-sky-400"
            style={{
              color: '#38bdf8',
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
