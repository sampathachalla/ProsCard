import React from 'react';
import { getConnectionPresentation } from '../connectionPresentation';
import { View, Pressable } from 'react-native';
import { CONNECTIONS_MIN_HEIGHT } from '../useConnectionsLayoutMetrics';
import { BOXED_SHADOW_MD } from '../../SectionSharedComponents';
import { ConnectionIcon } from '../ConnectionIcons';
import { Text } from '@/common/ui/Text';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import type { ConnectionsLayoutProps } from '../connections.types';
import { ConnectionsGrid } from '../ConnectionsGrid';
import { ConnectionsDock } from '../ConnectionsDock';

export function SpotlightLayout({
  fields,
  showEmpty,
  boxed,
  slots,
  compact,
  contentDriven,
  interactiveActionUrl,
  handlePress,
  fillSlot,
  fontFamily,
  useTwoColumns,
  fillIconSize,
  fullCardView,
  interactiveActions,
  letterSpacing,
  handleSaveContact,
  handleShareCard,
  compactHomepagePreview,
}: ConnectionsLayoutProps) {
  const [heroField, ...otherFields] = fields;
  const heroPresentation = heroField
    ? getConnectionPresentation(heroField, showEmpty)
    : null;

  return (
    <View
      className={`overflow-hidden p-3.5 gap-2.5 ${boxed ? "mb-5 rounded-[28px] border" : ""}`}
      style={[
        {
          backgroundColor: slots.surface,
          borderColor: boxed ? slots.highlight : undefined,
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
        <View style={{ gap: 8, width: "100%" }}>
          {heroField && heroPresentation && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${heroPresentation.label}: ${heroPresentation.value}`}
              disabled={!interactiveActionUrl(heroField)}
              onPress={() => handlePress(heroField)}
              className="flex-row items-center justify-between rounded-2xl p-3 active:opacity-80"
              style={{
                backgroundColor: slots.accent,
                minHeight: fillSlot ? 56 : undefined,
              }}
            >
              <View className="flex-row items-center flex-1 mr-2">
                <View
                  className={`mr-3 ${fillSlot ? "size-10" : "size-9"} items-center justify-center rounded-xl bg-white/20`}
                >
                  <ConnectionIcon
                    color="#FFFFFF"
                    field={heroField}
                    size={fillSlot ? 18 : 16}
                  />
                </View>
                <View className="flex-1 min-w-0">
                  <Text
                    variant="none"
                    className={`${fillSlot ? "text-xs" : "text-[11px]"} font-semibold uppercase text-white/80`}
                  >
                    {heroPresentation.label}
                  </Text>
                  <Text
                    variant="none"
                    adjustsFontSizeToFit
                    minimumFontScale={0.72}
                    numberOfLines={1}
                    className={`${fillSlot ? "text-base" : "text-sm"} font-bold tabular-nums text-white`}
                    style={{ fontFamily }}
                  >
                    {heroPresentation.value}
                  </Text>
                </View>
              </View>
              <FontAwesome6 name="chevron-right" size={14} color="#FFFFFF" />
            </Pressable>
          )}

          {otherFields.length > 0 &&
            <ConnectionsGrid
              items={otherFields}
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
                    className="flex-row items-center rounded-xl border px-3 py-2 active:opacity-70"
                    style={[
                      {
                        backgroundColor: slots.background,
                        borderColor: slots.highlight,
                      },
                      tileStyle,
                    ]}
                  >
                    <ConnectionIcon
                      color={slots.accent}
                      field={field}
                      size={fillSlot ? fillIconSize - 1 : 15}
                    />
                    <View className="ml-2.5 flex-1 min-w-0">
                      <Text
                        variant="none"
                        adjustsFontSizeToFit
                        minimumFontScale={0.72}
                        numberOfLines={1}
                        className={`${fillSlot ? "text-sm" : "text-xs"} font-semibold tabular-nums`}
                        style={{ color: slots.textPrimary, fontFamily }}
                      >
                        {presentation.value}
                      </Text>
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
