import React from 'react';
import { View } from 'react-native';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { Text } from '@/common/ui/Text';
import { getCardFontFamily } from '../../../cardTheme';
import { Building2 } from 'lucide-react-native';
import { ProfessionalTaglineFooter } from '../ProfessionalPieces';
import type { ProfessionalLayoutProps } from '../professional.types';

export function BannerLayout({
  companyFocusNameFontSize,
  compact,
  companyFocusAccreditationFontSize,
  companyFocusCompanyFontSize,
  companyFocusTitleFontSize,
  professionalName,
  boxed,
  setCompanyFocusMeasuredHeight,
  sectionBoundsStyle,
  slots,
  showTagline,
  spacing,
  cardTheme,
  accreditations,
  company,
  title,
  contentWidth,
  fullCardView,
  shared,
  tagline,
}: ProfessionalLayoutProps) {
  const nameLineHeight = Math.ceil(companyFocusNameFontSize * (compact ? 1.05 : 1.12));
  const accreditationLineHeight = Math.ceil(companyFocusAccreditationFontSize * (compact ? 1.1 : 1.15));
  const companyLineHeight = Math.ceil(companyFocusCompanyFontSize * (compact ? 1.05 : 1.12));
  const titleLineHeight = Math.ceil(companyFocusTitleFontSize * (compact ? 1.1 : 1.15));
  const trimmedName = professionalName.trim();
  const offsetChars = Math.min(4, Math.max(0, trimmedName.length));
  const namePrefix = trimmedName.slice(0, Math.max(0, trimmedName.length - offsetChars));
  return (
    <View
      className={`overflow-hidden ${boxed ? 'mb-5 rounded-[28px] border' : ''}`}
      onLayout={(event) => {
        const nextHeight = Math.round(event.nativeEvent.layout.height);
        setCompanyFocusMeasuredHeight((current) => (current === nextHeight ? current : nextHeight));
      }}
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
        className={showTagline ? 'min-h-0 justify-start' : 'min-h-0 flex-1 justify-start'}
        style={{
          paddingHorizontal: spacing.horizontal,
          paddingTop: spacing.tightVertical,
        }}
      >
        <Text
          variant="none"
          adjustsFontSizeToFit
          minimumFontScale={0.65}
          numberOfLines={1}
          className="self-start font-bold"
          style={{
            color: slots.textPrimary,
            fontFamily: getCardFontFamily(cardTheme.fontStyle),
            fontSize: companyFocusNameFontSize,
            lineHeight: nameLineHeight,
          }}
        >
          {professionalName}
        </Text>
        {accreditations ? (
          <View
            className="min-w-0 flex-row items-center"
            style={{ marginTop: compact ? 1 : 2 }}
          >
            {namePrefix ? (
              <View
                aria-hidden
                style={{
                  flexShrink: 0,
                  height: accreditationLineHeight,
                  justifyContent: 'center',
                  maxWidth: '45%',
                  opacity: 0,
                  overflow: 'hidden',
                }}
              >
                <Text
                  variant="none"
                  className="font-bold"
                  numberOfLines={1}
                  style={{
                    fontFamily: getCardFontFamily(cardTheme.fontStyle),
                    fontSize: companyFocusNameFontSize,
                    lineHeight: companyFocusNameFontSize,
                  }}
                >
                  {namePrefix}
                </Text>
              </View>
            ) : null}
            <Text
              variant="none"
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              numberOfLines={1}
              className="min-w-0 flex-1 font-semibold"
              style={{
                color: slots.accent,
                fontFamily: getCardFontFamily(cardTheme.fontStyle),
                fontSize: companyFocusAccreditationFontSize,
                lineHeight: accreditationLineHeight,
                textAlign: 'left',
              }}
            >
              {accreditations}
            </Text>
          </View>
        ) : null}
        <View
          className="min-w-0 flex-row items-center"
          style={{ marginTop: compact ? 0 : spacing.gap }}
        >
          <View
            className={`${compact ? 'mr-1.5 size-4' : 'mr-3 size-9'} items-center justify-center rounded-md`}
            style={{ backgroundColor: `${slots.accent}14` }}
          >
            <Building2 color={slots.accent} size={compact ? 10 : 18} />
          </View>
          <Text
            variant="none"
            adjustsFontSizeToFit
            minimumFontScale={0.65}
            numberOfLines={1}
            className="min-w-0 flex-1 font-black"
            style={{
              color: slots.textPrimary,
              fontFamily: getCardFontFamily(cardTheme.fontStyle),
              fontSize: companyFocusCompanyFontSize,
              lineHeight: companyLineHeight,
            }}
          >
            {company}
          </Text>
        </View>
        <Text
          variant="none"
          adjustsFontSizeToFit
          minimumFontScale={0.65}
          numberOfLines={compact ? 1 : 2}
          className="self-end text-right font-bold"
          style={{
            color: slots.textSecondary,
            fontFamily: getCardFontFamily(cardTheme.fontStyle),
            fontSize: companyFocusTitleFontSize,
            lineHeight: titleLineHeight,
            maxWidth: '72%',
            textAlign: 'right',
          }}
        >
          {title}
        </Text>
      </View>
      {showTagline ? (
        <ProfessionalTaglineFooter
          compact={compact}
          contentWidth={contentWidth}
          fullCardView={fullCardView}
          horizontalPadding={spacing.horizontal}
          mark="chevron"
          shared={shared}
          tagline={tagline}
        />
      ) : null}
    </View>
  );
}
