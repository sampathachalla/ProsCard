import React from 'react';
import { View, Pressable } from 'react-native';
import { CONNECTIONS_MIN_HEIGHT } from '../useConnectionsLayoutMetrics';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { getConnectionPresentation } from '../connectionPresentation';
import { ConnectionIcon } from '../ConnectionIcons';
import type { ConnectionsLayoutProps } from '../connections.types';
import { ConnectionsGrid } from '../ConnectionsGrid';
import { ConnectionCopy } from '../ConnectionCopy';
import { ConnectionsDock } from '../ConnectionsDock';

export function MinimalLayout({
  boxed,
  slots,
  compact,
  contentDriven,
  fields,
  useTwoColumns,
  showEmpty,
  interactiveActionUrl,
  handlePress,
  fillSlot,
  gridTileMinHeight,
  fillIconSize,
  densePreview,
  fontFamily,
  letterSpacing,
  compactHomepagePreview,
  fullCardView,
  interactiveActions,
  handleSaveContact,
  handleShareCard,
}: ConnectionsLayoutProps) {
  return (
    <View
      className={`overflow-hidden p-3 ${boxed ? "mb-5 rounded-[28px] border" : ""}`}
      style={[
        {
          backgroundColor: slots.background,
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
          paddingTop: 8,
          width: "100%",
        }}
      >
        <View style={{ width: "100%" }}>
          {<ConnectionsGrid
            items={fields}
            columns={useTwoColumns ? 2 : 1}
            gap={8}
            renderTile={(field, tileStyle) => {
              const presentation = getConnectionPresentation(
                field,
                showEmpty,
              );
              return (
                <Pressable
                  key={field.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${presentation.label}: ${presentation.value}`}
                  disabled={!interactiveActionUrl(field)}
                  onPress={() => handlePress(field)}
                  className="items-center justify-center border p-2.5 active:opacity-70"
                  style={[
                    {
                      backgroundColor: slots.surface,
                      borderColor: slots.accent,
                      borderRadius: 10,
                      minHeight: fillSlot ? 0 : gridTileMinHeight,
                    },
                    tileStyle,
                  ]}
                >
                  <ConnectionIcon
                    color={slots.accent}
                    field={field}
                    size={fillSlot ? fillIconSize + 2 : compact ? 17 : 22}
                  />
                  <View className="mt-1.5 w-full">
                    {<ConnectionCopy
                      presentation={presentation}
                      color={slots.textPrimary}
                      mutedColor={slots.textSecondary}
                      align={"center"}
                      fillSlot={fillSlot}
                      densePreview={densePreview}
                      fontFamily={fontFamily}
                      letterSpacing={letterSpacing}
                      compactHomepagePreview={compactHomepagePreview}
                      compact={compact}
                    />}
                  </View>
                </Pressable>
              );
            }}
            fillSlot={fillSlot}
          />}
        </View>
        <View style={{ marginTop: 14 }}>{<ConnectionsDock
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
