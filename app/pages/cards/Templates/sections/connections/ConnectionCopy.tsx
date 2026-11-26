import React from 'react';
import type { ConnectionPresentation, ConnectionsLayoutProps } from './connections.types';
import { View } from 'react-native';
import { Text } from '@/common/ui/Text';

type ConnectionCopyProps = Pick<ConnectionsLayoutProps, 'fillSlot' | 'densePreview' | 'fontFamily' | 'letterSpacing' | 'compactHomepagePreview' | 'compact'> & {
  presentation: ConnectionPresentation;
  color: string;
  mutedColor: string;
  align?: "left" | "center";
  showLabel?: boolean;
};

export function ConnectionCopy({
  fillSlot,
  densePreview,
  fontFamily,
  letterSpacing,
  compactHomepagePreview,
  compact,
  presentation,
  color,
  mutedColor,
  align = "left",
  showLabel = true,
}: ConnectionCopyProps) {
  return (
  <View className="min-w-0 flex-1">
    {showLabel ? (
      <Text
        variant="none"
        numberOfLines={1}
        className={`${fillSlot && !densePreview ? "text-xs" : "text-[11px]"} font-semibold uppercase`}
        style={{
          color: mutedColor,
          fontFamily,
          letterSpacing,
          textAlign: align,
        }}
      >
        {presentation.label}
      </Text>
    ) : null}
    <Text
      variant="none"
      adjustsFontSizeToFit
      minimumFontScale={0.72}
      numberOfLines={1}
      className={
        compactHomepagePreview
          ? "text-[13px] font-semibold"
          : fillSlot
          ? densePreview
            ? "text-[15px] font-bold"
            : "text-base font-bold"
          : compact
            ? "text-[13px] font-bold"
            : "text-sm font-bold"
      }
      style={{
        color,
        fontFamily,
        fontVariant: ["tabular-nums"],
        letterSpacing,
        textAlign: align,
      }}
    >
      {presentation.value}
    </Text>
  </View>
);
}
