import React from 'react';
import type { CardDetailField } from '../../cardDetailTemplate';
import { type ViewStyle, View } from 'react-native';
import type { ConnectionsLayoutProps } from './connections.types';

type ConnectionsGridProps = Pick<ConnectionsLayoutProps, 'fillSlot'> & {
  items: CardDetailField[];
  columns: number;
  gap: number;
  renderTile: (
      field: CardDetailField,
      tileStyle: ViewStyle,
    ) => React.ReactNode;
};

export function ConnectionsGrid({ fillSlot, items, columns, gap, renderTile }: ConnectionsGridProps) {
  if (fillSlot) {
    const rows: CardDetailField[][] = [];
    for (let i = 0; i < items.length; i += columns)
      rows.push(items.slice(i, i + columns));
    return (
      <View
        style={{
          gap,
          width: "100%",
        }}
      >
        {rows.map((row, rowIndex) => (
          <View
            key={rowIndex}
            style={{
              flexDirection: "row",
              gap,
              minHeight: 0,
            }}
          >
            {row.map((field) => renderTile(field, { flex: 1, minWidth: 0 }))}
            {Array.from({ length: columns - row.length }, (_, i) => (
              <View key={`spacer-${i}`} style={{ flex: 1 }} />
            ))}
          </View>
        ))}
      </View>
    );
  }
  const tileWidth = columns === 1 ? "100%" : "48.5%";
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap }}>
      {items.map((field) => renderTile(field, { width: tileWidth }))}
    </View>
  );
}
