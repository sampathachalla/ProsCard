import React from 'react';
import { View, Pressable } from 'react-native';
import { CONNECTIONS_MIN_HEIGHT } from '../useConnectionsLayoutMetrics';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { getConnectionPresentation } from '../connectionPresentation';
import { ChannelSquircleIcon } from '../ConnectionIcons';
import type { ConnectionsLayoutProps } from '../connections.types';
import { ConnectionCopy } from '../ConnectionCopy';
import { ConnectionsDock } from '../ConnectionsDock';

export function ClassicLayout({
  fixedSlotFieldGap,
  fields,
  compactHomepagePreview,
  densePreview,
  fillSlot,
  boxed,
  slots,
  compact,
  contentDriven,
  showEmpty,
  interactiveActionUrl,
  handlePress,
  fontFamily,
  letterSpacing,
  fullCardView,
  interactiveActions,
  handleSaveContact,
  handleShareCard,
}: ConnectionsLayoutProps) {

  // Action Tiles (classic): clean corporate directory rows with vivid ChannelSquircleIcon
  const fieldGap =
    fixedSlotFieldGap ??
    (fields.length <= 4 ? 20 : fields.length === 5 ? 18 : 14);
  const classicSquircleSize = compactHomepagePreview ? 34 : densePreview ? 38 : fillSlot ? 42 : 44;
  const classicIconSize = compactHomepagePreview ? 15 : densePreview ? 16 : 18;
  const classicRadius = compactHomepagePreview ? 10 : 12;

  return (
    <View
      className={`overflow-hidden px-4 py-2 ${boxed ? "mb-5 rounded-[28px] border" : ""}`}
      style={[
        {
          justifyContent: fillSlot ? "flex-start" : undefined,
          backgroundColor: slots.surface,
          borderColor: boxed ? slots.accent : undefined,
          height: compact && !contentDriven ? "100%" : undefined,
          minHeight: compact ? undefined : CONNECTIONS_MIN_HEIGHT,
        },
        boxed ? BOXED_SHADOW_SM : null,
      ]}
    >
      <View
        style={{
          flex: contentDriven ? undefined : 1,
          justifyContent: "flex-start",
          paddingTop: compactHomepagePreview ? 12 : 8,
          width: "100%",
        }}
      >
        <View
          style={{
            gap: fieldGap,
            width: "100%",
          }}
        >
          {fields.map((field, index) => {
            const presentation = getConnectionPresentation(field, showEmpty);
            return (
              <Pressable
                key={field.id}
                accessibilityRole="button"
                accessibilityLabel={`${presentation.label}: ${presentation.value}`}
                disabled={!interactiveActionUrl(field)}
                onPress={() => handlePress(field)}
                className="flex-row items-center active:opacity-75"
                style={{
                  borderBottomColor: slots.borderColor,
                  borderBottomWidth:
                    compactHomepagePreview || index === fields.length - 1 ? 0 : 1,
                  paddingBottom:
                    index === fields.length - 1 ? 0 : Math.round(fieldGap / 2),
                }}
              >
                <View className={`${compactHomepagePreview ? "mr-3" : "mr-4"}`}>
                  <ChannelSquircleIcon
                    defaultColor={slots.accent}
                    field={field}
                    iconSize={classicIconSize}
                    rounded={classicRadius}
                    size={classicSquircleSize}
                  />
                </View>
                {<ConnectionCopy
                  presentation={presentation}
                  color={slots.textPrimary}
                  mutedColor={slots.textSecondary}
                  fillSlot={fillSlot}
                  densePreview={densePreview}
                  fontFamily={fontFamily}
                  letterSpacing={letterSpacing}
                  compactHomepagePreview={compactHomepagePreview}
                  compact={compact}
                />}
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
