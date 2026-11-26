import React from 'react';
import { View, Pressable } from 'react-native';
import { CONNECTIONS_MIN_HEIGHT } from '../useConnectionsLayoutMetrics';
import { BOXED_SHADOW_SM } from '../../SectionSharedComponents';
import { Text } from '@/common/ui/Text';
import { getConnectionPresentation } from '../connectionPresentation';
import { ChannelSquircleIcon } from '../ConnectionIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import type { ConnectionsLayoutProps } from '../connections.types';
import { ConnectionsDock } from '../ConnectionsDock';

export function ClassicNewLayout({
  fixedSlotFieldGap,
  fields,
  compactHomepagePreview,
  boxed,
  compact,
  contentDriven,
  showEmpty,
  interactiveActionUrl,
  handlePress,
  fontFamily,
  letterSpacing,
  fullCardView,
  slots,
  interactiveActions,
  handleSaveContact,
  handleShareCard,
}: ConnectionsLayoutProps) {
  const fieldGap =
    fixedSlotFieldGap ??
    (fields.length <= 4 ? 18 : fields.length === 5 ? 14 : 12);
  const squircleSize = compactHomepagePreview ? 34 : 42;
  const squircleIconSize = compactHomepagePreview ? 15 : 18;
  const squircleRadius = compactHomepagePreview ? 10 : 12;

  return (
    <View
      className={`overflow-hidden px-4 py-2 ${boxed ? "mb-5 rounded-[28px] border" : ""}`}
      style={[
        {
          backgroundColor: "#070d1e",
          borderColor: "rgba(56, 189, 248, 0.25)",
          borderWidth: 1,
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
        <View className="mb-2 self-start rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1">
          <Text
            variant="none"
            className="text-[11px] font-bold tracking-wider text-sky-400 uppercase"
          >
            CHANNELS & LINKS
          </Text>
        </View>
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
                className="flex-row items-center rounded-2xl border px-3.5 py-2.5 active:opacity-75"
                style={{
                  backgroundColor: "#0a1128",
                  borderColor: "rgba(56, 189, 248, 0.25)",
                }}
              >
                <View className="mr-3">
                  <ChannelSquircleIcon
                    defaultColor="#38bdf8"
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
                    className="text-[10px] font-bold tracking-wider uppercase text-sky-400"
                    style={{ fontFamily, letterSpacing }}
                  >
                    {presentation.label}
                  </Text>
                  <Text
                    variant="none"
                    adjustsFontSizeToFit
                    minimumFontScale={0.72}
                    numberOfLines={1}
                    className="text-sm font-bold text-white"
                    style={{ fontFamily, letterSpacing }}
                  >
                    {presentation.value || presentation.label}
                  </Text>
                </View>
                <FontAwesome6
                  name="chevron-right"
                  size={11}
                  color="#38bdf8"
                  style={{ marginLeft: 6 }}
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
