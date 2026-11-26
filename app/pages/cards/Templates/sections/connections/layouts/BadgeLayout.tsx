import React from 'react';
import type { CardDetailField } from '../../../cardDetailTemplate';
import { type ViewStyle, Pressable, View } from 'react-native';
import { getConnectionPresentation } from '../connectionPresentation';
import { BOXED_SHADOW_SM, BOXED_SHADOW_MD } from '../../SectionSharedComponents';
import { ChannelSquircleIcon } from '../ConnectionIcons';
import { Text } from '@/common/ui/Text';
import { CONNECTIONS_MIN_HEIGHT } from '../useConnectionsLayoutMetrics';
import type { ConnectionsLayoutProps } from '../connections.types';
import { ConnectionsGrid } from '../ConnectionsGrid';
import { ConnectionsDock } from '../ConnectionsDock';

export function BadgeLayout({
  compact,
  width,
  showEmpty,
  interactiveActionUrl,
  handlePress,
  slots,
  fillSlot,
  fillIconSize,
  fillIconBox,
  fontFamily,
  letterSpacing,
  boxed,
  contentDriven,
  fields,
  fullCardView,
  interactiveActions,
  handleSaveContact,
  handleShareCard,
  compactHomepagePreview,
}: ConnectionsLayoutProps) {
  const dockItemWidth = compact ? "23.5%" : width >= 600 ? "23.5%" : "31.5%";
  const renderDockTile = (field: CardDetailField, tileStyle: ViewStyle) => {
    const presentation = getConnectionPresentation(field, showEmpty);
    return (
      <Pressable
        key={field.id}
        accessibilityRole="button"
        accessibilityLabel={`${presentation.label}: ${presentation.value}`}
        disabled={!interactiveActionUrl(field)}
        onPress={() => handlePress(field)}
        className={`${compact ? "px-1.5 py-2" : "px-2 py-2.5"} items-center justify-center rounded-2xl border active:opacity-70`}
        style={[
          {
            backgroundColor: slots.surface,
            borderColor: slots.highlight,
            minHeight: fillSlot ? 0 : compact ? 58 : 70,
          },
          BOXED_SHADOW_SM,
          tileStyle,
        ]}
      >
        <ChannelSquircleIcon
          defaultColor={slots.accent}
          field={field}
          iconSize={fillSlot ? fillIconSize - 1 : compact ? 15 : 18}
          rounded={fillSlot ? 10 : 12}
          size={fillSlot ? fillIconBox - 2 : compact ? 34 : 40}
        />
        <Text
          variant="none"
          numberOfLines={1}
          className={`${compact ? "mt-1.5" : "mt-2"} ${fillSlot ? "text-xs" : "text-[11px]"} font-extrabold`}
          style={{
            color: slots.textPrimary,
            fontFamily,
            letterSpacing,
            textAlign: "center",
          }}
        >
          {presentation.label}
        </Text>
      </Pressable>
    );
  };
  return (
    <View
      className={`overflow-hidden ${compact ? "p-3" : "p-4"} ${boxed ? "mb-5 rounded-[28px] border" : ""}`}
      style={[
        {
          backgroundColor: slots.background,
          borderColor: boxed ? slots.accent : undefined,
          height: compact && !contentDriven ? "100%" : undefined,
          minHeight: compact ? undefined : CONNECTIONS_MIN_HEIGHT,
        },
        boxed ? BOXED_SHADOW_MD : null,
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
          {fillSlot ? (
            <ConnectionsGrid
              items={fields}
              columns={4}
              gap={8}
              renderTile={renderDockTile}
              fillSlot={fillSlot}
            />
          ) : (
            <View className="flex-row flex-wrap items-stretch justify-between gap-y-2">
              {fields.map((field) =>
                renderDockTile(field, { width: dockItemWidth }),
              )}
            </View>
          )}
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
