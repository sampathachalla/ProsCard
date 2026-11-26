import React from 'react';
import { View, Pressable } from 'react-native';
import { CONNECTIONS_MIN_HEIGHT } from '../useConnectionsLayoutMetrics';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { getConnectionPresentation } from '../connectionPresentation';
import { ChannelSquircleIcon } from '../ConnectionIcons';
import { Text } from '@/common/ui/Text';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import type { ConnectionsLayoutProps } from '../connections.types';
import { ConnectionsDock } from '../ConnectionsDock';

export function BannerLayout({
  fixedSlotFieldGap,
  fields,
  fillSlot,
  compactHomepagePreview,
  boxed,
  slots,
  compact,
  contentDriven,
  spacing,
  showEmpty,
  interactiveActionUrl,
  handlePress,
  densePreview,
  fontFamily,
  letterSpacing,
  fullCardView,
  interactiveActions,
  handleSaveContact,
  handleShareCard,
}: ConnectionsLayoutProps) {
  const fieldGap =
    fixedSlotFieldGap ??
    (fields.length <= 4 ? 16 : fields.length === 5 ? 13 : 10);
  const boxMinHeight = fillSlot ? (fields.length <= 4 ? 64 : 56) : 52;
  const squircleSize = compactHomepagePreview ? 32 : 38;
  const squircleIconSize = compactHomepagePreview ? 14 : 17;
  const squircleRadius = compactHomepagePreview ? 9 : 11;

  return (
    <View
      className={`overflow-hidden ${boxed ? "mb-5 rounded-[28px] border" : ""}`}
      style={[
        {
          backgroundColor: slots.background,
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
          paddingTop: 8,
          width: "100%",
        }}
      >
        <View style={{ gap: fieldGap, width: "100%" }}>
          {fields.map((field) => {
            const presentation = getConnectionPresentation(field, showEmpty);
            return (
              <Pressable
                key={field.id}
                accessibilityRole="button"
                accessibilityLabel={`${presentation.label}: ${presentation.value}`}
                disabled={!interactiveActionUrl(field)}
                onPress={() => handlePress(field)}
                className="flex-row items-center rounded-2xl border active:opacity-70"
                style={{
                  backgroundColor: slots.surface,
                  borderColor: slots.highlight,
                  minHeight: boxMinHeight,
                  paddingHorizontal: 16,
                  paddingVertical: densePreview ? 10 : 14,
                }}
              >
                <View className="mr-3">
                  <ChannelSquircleIcon
                    defaultColor={slots.accent}
                    field={field}
                    iconSize={squircleIconSize}
                    rounded={squircleRadius}
                    size={squircleSize}
                  />
                </View>
                <View className="min-w-0 flex-1">
                  <Text
                    variant="none"
                    numberOfLines={1}
                    className="text-[10px] font-bold tracking-wider uppercase"
                    style={{
                      color: slots.textSecondary,
                      fontFamily,
                      letterSpacing,
                    }}
                  >
                    {presentation.label}
                  </Text>
                  <Text
                    variant="none"
                    adjustsFontSizeToFit
                    minimumFontScale={0.72}
                    numberOfLines={1}
                    className={`font-semibold ${fillSlot ? "text-base" : densePreview ? "text-xs" : "text-sm"}`}
                    style={{ color: slots.textPrimary, fontFamily }}
                  >
                    {presentation.value || presentation.label}
                  </Text>
                </View>
                <FontAwesome6
                  name="arrow-right"
                  size={12}
                  color={slots.accent}
                  style={{ marginLeft: 8 }}
                />
              </Pressable>
            );
          })}
        </View>
        <View style={{ marginTop: fieldGap }}>{<ConnectionsDock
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
