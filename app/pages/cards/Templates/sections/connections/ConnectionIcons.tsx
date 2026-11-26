import React from 'react';
import type { CardDetailField } from '../../cardDetailTemplate';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { getConnectionIconName, getChannelGradient } from './connectionPresentation';
import { LinearGradient } from 'expo-linear-gradient';

export function ConnectionIcon({
  color,
  field,
  size,
}: {
  color: string;
  field: CardDetailField;
  size: number;
}) {
  return (
    <FontAwesome6
      color={color}
      name={getConnectionIconName(field)}
      size={size}
    />
  );
}

export function ChannelSquircleIcon({
  defaultColor,
  field,
  iconSize = 20,
  rounded = 14,
  size = 46,
}: {
  defaultColor: string;
  field: CardDetailField;
  iconSize?: number;
  rounded?: number;
  size?: number;
}) {
  const gradientColors = getChannelGradient(field, defaultColor);
  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: size,
        height: size,
        borderRadius: rounded,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: gradientColors[0],
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.28,
        shadowRadius: 5,
        elevation: 3,
      }}
    >
      <FontAwesome6
        color="#ffffff"
        name={getConnectionIconName(field)}
        size={iconSize}
      />
    </LinearGradient>
  );
}
