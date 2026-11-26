import React from 'react';
import { getCardFontFamily } from '../../../cardTheme';
import { View, Pressable } from 'react-native';
import { CONNECTIONS_MIN_HEIGHT } from '../useConnectionsLayoutMetrics';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { getConnectionPresentation } from '../connectionPresentation';
import { ConnectionIcon } from '../ConnectionIcons';
import { Text } from '@/common/ui/Text';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import type { ConnectionsLayoutProps } from '../connections.types';
import { ConnectionsDock } from '../ConnectionsDock';

export function CompactLayout({
  compactHomepagePreview,
  densePreview,
  boxed,
  slots,
  compact,
  contentDriven,
  spacing,
  fields,
  showEmpty,
  interactiveActionUrl,
  handlePress,
  fullCardView,
  interactiveActions,
  fontFamily,
  letterSpacing,
  handleSaveContact,
  handleShareCard,
}: ConnectionsLayoutProps) {
  const enterpriseFont = getCardFontFamily("modern");
  const markIconSize = compactHomepagePreview ? 16 : densePreview ? 17 : 18;
  const rowPaddingV = compactHomepagePreview ? 10 : densePreview ? 11 : 13;
  const dockGap = compactHomepagePreview ? 12 : densePreview ? 14 : 18;

  return (
    <View
      className={`overflow-hidden ${boxed ? "mb-5 rounded-[28px] border" : ""}`}
      style={[
        {
          backgroundColor: slots.surface,
          borderColor: boxed ? slots.highlight : undefined,
          height: compact && !contentDriven ? "100%" : undefined,
          minHeight: compact ? undefined : CONNECTIONS_MIN_HEIGHT,
          paddingBottom: spacing.vertical,
          paddingHorizontal: spacing.horizontal,
          paddingTop: spacing.tightVertical,
        },
        boxed ? BOXED_SHADOW_SM : null,
      ]}
    >
      <View
        style={{
          flex: contentDriven ? undefined : 1,
          justifyContent: "flex-start",
          paddingTop: 6,
          width: "100%",
        }}
      >
        <View style={{ width: "100%" }}>
          {fields.map((field) => {
            const presentation = getConnectionPresentation(field, showEmpty);
            return (
              <Pressable
                key={field.id}
                accessibilityRole="button"
                accessibilityLabel={`${presentation.label}: ${presentation.value}`}
                disabled={!interactiveActionUrl(field)}
                onPress={() => handlePress(field)}
                className="min-w-0 flex-row items-center active:opacity-75"
                style={{
                  gap: 14,
                  paddingVertical: rowPaddingV,
                }}
              >
                <ConnectionIcon
                  color={slots.accent}
                  field={field}
                  size={markIconSize}
                />
                <View className="min-w-0 flex-1">
                  <Text
                    variant="none"
                    numberOfLines={1}
                    className="text-[10px] font-semibold uppercase"
                    style={{
                      color: slots.textSecondary,
                      fontFamily: enterpriseFont,
                      letterSpacing: 0.8,
                    }}
                  >
                    {presentation.label}
                  </Text>
                  <Text
                    variant="none"
                    adjustsFontSizeToFit
                    minimumFontScale={0.78}
                    numberOfLines={2}
                    className="mt-0.5 text-[15px] font-medium leading-5"
                    style={{
                      color: slots.textPrimary,
                      fontFamily: enterpriseFont,
                      fontVariant: ["tabular-nums"],
                    }}
                  >
                    {presentation.value}
                  </Text>
                </View>
                {interactiveActionUrl(field) ? (
                  <FontAwesome6
                    color={slots.textSecondary}
                    name="chevron-right"
                    size={12}
                    style={{ opacity: 0.55 }}
                  />
                ) : null}
              </Pressable>
            );
          })}
        </View>
        <View style={{ marginTop: dockGap }}>{<ConnectionsDock
          fullCardView={fullCardView}
          slots={slots}
          compact={compact}
          interactiveActions={interactiveActions}
          fontFamily={fontFamily}
          letterSpacing={letterSpacing}
          handleSaveContact={handleSaveContact}
          handleShareCard={handleShareCard}
          compactHomepagePreview={compactHomepagePreview}
        />}</View>
      </View>
    </View>
  );
}
