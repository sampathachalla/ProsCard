import React from 'react';
import type { SharedPieceProps } from './professional.types';
import { Text } from '@/common/ui/Text';
import { getCardFontFamily, getCardLetterSpacing } from '../../cardTheme';
import { View, Platform } from 'react-native';
import { Building2 } from 'lucide-react-native';
import { getProfessionalTaglineFontSize } from '@/utils/cardTextLayout';

export function ProfessionalName({
  accreditations,
  align = 'left',
  cardTheme,
  compact,
  emphasized = false,
  fontSize,
  name,
  numberOfLines,
  slots,
}: SharedPieceProps & {
  accreditations?: string;
  align?: 'left' | 'center' | 'right';
  emphasized?: boolean;
  fontSize?: number;
  name: string;
  numberOfLines?: number;
}) {
  const displayName = [name, accreditations?.trim()].filter(Boolean).join(', ');
  return (
    <Text
      variant="none"
      adjustsFontSizeToFit
      minimumFontScale={0.72}
      numberOfLines={numberOfLines ?? (compact ? 2 : 3)}
      className={
        emphasized
          ? compact
            ? 'text-xl font-black leading-tight'
            : 'text-3xl font-black leading-tight'
          : compact
            ? 'text-base font-black leading-tight'
            : 'text-2xl font-black leading-tight'
      }
      style={{
        color: slots.textPrimary,
        fontSize,
        fontFamily: getCardFontFamily(cardTheme.fontStyle),
        letterSpacing: getCardLetterSpacing(cardTheme.fontStyle),
        lineHeight: fontSize ? Math.ceil(fontSize * 1.14) : undefined,
        textAlign: align,
      }}
    >
      {displayName}
    </Text>
  );
}

export function ProfessionalRole({
  align = 'left',
  cardTheme,
  company,
  compact,
  emphasizedCompany = false,
  emphasizedTitle = false,
  companyFontSize,
  slots,
  title,
  titleFontSize,
}: SharedPieceProps & {
  align?: 'left' | 'center' | 'right';
  company: string;
  emphasizedCompany?: boolean;
  emphasizedTitle?: boolean;
  companyFontSize?: number;
  title: string;
  titleFontSize?: number;
}) {
  const alignmentClass = align === 'center' ? 'items-center' : align === 'right' ? 'items-end' : 'items-start';
  return (
    <View className={alignmentClass} style={{ maxWidth: '100%', minWidth: 0, overflow: 'hidden' }}>
      <Text
        variant="none"
        adjustsFontSizeToFit={!titleFontSize}
        minimumFontScale={0.72}
        numberOfLines={compact ? 1 : 2}
        className={`font-extrabold ${emphasizedTitle ? (compact ? 'text-base' : 'text-lg') : compact ? 'text-sm' : 'text-base'}`}
        style={{
          color: slots.textPrimary,
          fontSize: titleFontSize,
          fontStyle: 'normal',
          fontWeight: titleFontSize ? '600' : undefined,
          lineHeight: titleFontSize ? Math.ceil(titleFontSize * 1.2) : undefined,
          fontFamily: titleFontSize ? undefined : getCardFontFamily(cardTheme.fontStyle),
          letterSpacing: getCardLetterSpacing(cardTheme.fontStyle),
          textAlign: align,
          flexShrink: 1,
          maxWidth: '100%',
        }}
      >
        {title}
      </Text>
      <View className={`mt-0.5 max-w-full flex-row items-center ${align === 'right' ? 'justify-end' : ''}`}>
        <Building2 color={slots.textSecondary} size={compact ? 11 : 14} />
        <Text
          variant="none"
          adjustsFontSizeToFit={!companyFontSize}
          minimumFontScale={0.72}
          numberOfLines={1}
          className={`ml-1.5 font-semibold ${emphasizedCompany ? (compact ? 'text-sm' : 'text-base') : compact ? 'text-[13px]' : 'text-sm'}`}
          style={{
            color: slots.textSecondary,
            fontSize: companyFontSize,
            flexShrink: 1,
            fontStyle: 'normal',
            fontWeight: '700',
            lineHeight: companyFontSize ? Math.ceil(companyFontSize * 1.2) : undefined,
            fontFamily: companyFontSize ? undefined : getCardFontFamily(cardTheme.fontStyle),
            letterSpacing: getCardLetterSpacing(cardTheme.fontStyle),
            textAlign: align,
          }}
        >
          {company}
        </Text>
      </View>
    </View>
  );
}

export function ProfessionalTagline({
  cardTheme,
  compact,
  contrastOnGradient = false,
  emphasized = false,
  fontSize,
  lineHeight,
  numberOfLines,
  slots,
  tagline,
  centered = false,
}: SharedPieceProps & {
  tagline: string;
  centered?: boolean;
  contrastOnGradient?: boolean;
  emphasized?: boolean;
  fontSize?: number;
  lineHeight?: number;
  numberOfLines?: number;
}) {
  if (!tagline) return null;
  const textSizeClass =
    fontSize != null
      ? ''
      : emphasized
        ? compact
          ? 'text-lg leading-6'
          : 'text-xl leading-7'
        : compact
          ? 'text-base leading-6'
          : 'text-lg leading-7';
  const lineLimit = numberOfLines ?? (emphasized && compact ? 3 : compact ? 4 : 5);
  const webTagline = Platform.OS === 'web';

  return (
    <View className={centered ? 'w-full items-center' : 'w-full'} style={{ minWidth: 0 }}>
      <Text
        variant="none"
        adjustsFontSizeToFit={webTagline ? false : true}
        minimumFontScale={webTagline ? undefined : 0.8}
        numberOfLines={webTagline ? undefined : lineLimit}
        className={`font-bold italic ${textSizeClass} ${centered ? 'text-center' : ''}`}
        style={{
          color: slots.textPrimary,
          fontSize,
          lineHeight: lineHeight ?? (fontSize ? Math.ceil(fontSize * 1.18) : undefined),
          fontFamily: getCardFontFamily(cardTheme.fontStyle),
          letterSpacing: getCardLetterSpacing(cardTheme.fontStyle),
          textAlign: centered ? 'center' : 'left',
          ...(contrastOnGradient
            ? {
                textShadowColor: 'rgba(0, 0, 0, 0.35)',
                textShadowOffset: { width: 0, height: 1 },
                textShadowRadius: 3,
              }
            : {}),
        }}
      >
        {tagline}
      </Text>
    </View>
  );
}

export function ProfessionalTaglineFooter({
  centered = false,
  compact,
  contentWidth,
  fillGap = false,
  fullCardView,
  horizontalPadding,
  mark,
  shared,
  tagline,
}: {
  centered?: boolean;
  compact: boolean;
  contentWidth: number;
  fillGap?: boolean;
  fullCardView: boolean;
  horizontalPadding: number;
  mark: 'quote' | 'diamond' | 'chevron' | 'star';
  shared: SharedPieceProps;
  tagline: string;
}) {
  if (!tagline) return null;
  const accent = shared.slots.accent;
  const taglineTextWidth = Math.max(
    160,
    contentWidth - horizontalPadding * 2 - (mark === 'quote' ? 36 : 28),
  );
  const responsiveFontSize = fillGap
    ? (compact ? 22 : 26)
    : getProfessionalTaglineFontSize(taglineTextWidth, tagline.length, compact);
  const quoteSize = fillGap ? (compact ? 40 : 48) : compact ? 28 : 34;
  const chevronSize = fillGap ? (compact ? 36 : 44) : compact ? 26 : 32;
  const starSize = compact ? 22 : 26;
  const diamondSize = compact ? 14 : 16;
  const symbol =
    mark === 'quote' ? (
      <Text
        variant="none"
        style={{
          color: accent,
          fontFamily: getCardFontFamily(shared.cardTheme.fontStyle),
          fontSize: quoteSize,
          lineHeight: quoteSize,
          opacity: 0.55,
        }}
      >
        “
      </Text>
    ) : mark === 'diamond' ? (
      <Text variant="none" style={{ color: accent, fontSize: diamondSize, lineHeight: diamondSize + 4, opacity: 0.85 }}>
        ◆
      </Text>
    ) : mark === 'chevron' ? (
      <Text variant="none" style={{ color: accent, fontSize: chevronSize, lineHeight: chevronSize, opacity: 0.55 }}>
        »
      </Text>
    ) : (
      <Text variant="none" style={{ color: accent, fontSize: starSize, lineHeight: starSize + 4, opacity: 0.7 }}>
        ✦
      </Text>
    );

  return (
    <View
      style={{
        alignItems: 'center',
        flex: fillGap ? 1 : undefined,
        flexDirection: 'row',
        justifyContent: centered ? 'center' : 'flex-start',
        marginTop: fillGap ? 0 : 8,
        paddingBottom: fillGap ? 10 : 4,
        paddingLeft: horizontalPadding,
        paddingRight: horizontalPadding,
        paddingTop: fillGap ? 8 : 0,
      }}
    >
      <View style={{ marginRight: 8, flexShrink: 0 }}>{symbol}</View>
      <View style={{ flex: 1, minWidth: 0, maxWidth: centered ? '94%' : undefined }}>
        <ProfessionalTagline
          {...shared}
          centered={centered}
          fontSize={responsiveFontSize}
          lineHeight={fillGap ? (compact ? 28 : 32) : compact ? 20 : 22}
          numberOfLines={Platform.OS === 'web' ? undefined : 2}
          slots={{ ...shared.slots, textPrimary: shared.slots.textSecondary }}
          tagline={tagline}
        />
      </View>
    </View>
  );
}
