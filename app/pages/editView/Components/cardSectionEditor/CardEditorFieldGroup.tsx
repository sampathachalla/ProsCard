import { View, Pressable } from 'react-native';
import { Text } from '@/common/ui/Text';
import { Minus, Plus } from 'lucide-react-native';

export function CardEditorFieldGroup({
  children,
  collapsible = false,
  dense = false,
  description,
  expanded = true,
  headerAccessory,
  icon: Icon,
  onToggle,
  title,
}: {
  children: React.ReactNode;
  collapsible?: boolean;
  dense?: boolean;
  description?: string;
  expanded?: boolean;
  headerAccessory?: React.ReactNode;
  icon?: React.ComponentType<{ color: string; size: number }>;
  onToggle?: () => void;
  title: string;
}) {
  return (
    <View className="mb-3.5 rounded-2xl border border-slate-200/90 bg-card p-4 shadow-sm dark:border-slate-800/90 dark:bg-[#0c1424]">
      <Pressable
        accessibilityLabel={`${expanded ? 'Collapse' : 'Expand'} ${title}`}
        accessibilityRole={collapsible ? 'button' : undefined}
        accessibilityState={collapsible ? { expanded } : undefined}
        disabled={!collapsible}
        onPress={onToggle}
        className={`flex-row items-center ${expanded ? 'mb-3' : ''}`}
      >
        {Icon ? (
          <View className="mr-2.5 h-6 w-6 items-center justify-center rounded-lg bg-blue-500/10 dark:bg-blue-500/20">
            <Icon color="#3b82f6" size={14} />
          </View>
        ) : null}
        <View className="flex-1">
          <Text className="text-[11px] font-bold uppercase tracking-wider text-textMuted dark:text-slate-400">{title}</Text>
          {description ? <Text className="mt-0.5 text-xs text-textMuted dark:text-slate-400">{description}</Text> : null}
        </View>
        {headerAccessory}
        {collapsible ? (
          <View className="ml-2 h-6 w-6 items-center justify-center rounded-md border border-slate-300/80 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
            {expanded ? <Minus color="#64748b" size={14} strokeWidth={2.4} /> : <Plus color="#64748b" size={14} strokeWidth={2.4} />}
          </View>
        ) : null}
      </Pressable>
      {expanded ? children : null}
    </View>
  );
}
