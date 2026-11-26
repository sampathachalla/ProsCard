import React from 'react';
import { View, Pressable } from 'react-native';
import { CONNECTIONS_MIN_HEIGHT } from '../useConnectionsLayoutMetrics';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { getConnectionPresentation, getChannelGradient } from '../connectionPresentation';
import { ConnectionIcon } from '../ConnectionIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import type { ConnectionsLayoutProps } from '../connections.types';
import { ConnectionCopy } from '../ConnectionCopy';
import { ConnectionsDock } from '../ConnectionsDock';

export function EditorialLayout({
  fixedSlotFieldGap,
  fields,
  compactHomepagePreview,
  boxed,
  slots,
  compact,
  contentDriven,
  spacing,
  showEmpty,
  interactiveActionUrl,
  handlePress,
  fillSlot,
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
    (fields.length <= 4 ? 20 : fields.length === 5 ? 18 : 14);
  const squircleIconSize = compactHomepagePreview ? 13 : 16;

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
          paddingTop: 8,
          width: "100%",
        }}
      >
        <View style={{ gap: fieldGap, width: "100%" }}>
          {fields.map((field, idx) => {
            const presentation = getConnectionPresentation(field, showEmpty);
            return (
              <Pressable
                key={field.id}
                accessibilityRole="button"
                accessibilityLabel={`${presentation.label}: ${presentation.value}`}
                disabled={!interactiveActionUrl(field)}
                onPress={() => handlePress(field)}
                className="flex-row items-center active:opacity-70"
                style={{
                  borderBottomWidth: idx === fields.length - 1 ? 0 : 1,
                  borderBottomColor: slots.borderColor,
                  paddingBottom:
                    idx === fields.length - 1 ? 0 : Math.round(fieldGap / 2),
                }}
              >
                <View className="mr-3">
                  <View style={{ width: compactHomepagePreview ? 24 : 30, alignItems: "center" }}>
                  <ConnectionIcon
                    color={getChannelGradient(field, slots.accent)[0]}
                    field={field}
                    size={squircleIconSize + 3}
                  />
                  </View>
                </View>
                {<ConnectionCopy
                  presentation={presentation}
                  color={slots.textPrimary}
                  mutedColor={slots.textSecondary}
                  align={"left"}
                  showLabel={false}
                  fillSlot={fillSlot}
                  densePreview={densePreview}
                  fontFamily={fontFamily}
                  letterSpacing={letterSpacing}
                  compactHomepagePreview={compactHomepagePreview}
                  compact={compact}
                />}
                <FontAwesome6
                  name="arrow-up-right-from-square"
                  size={12}
                  color={slots.textSecondary}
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
