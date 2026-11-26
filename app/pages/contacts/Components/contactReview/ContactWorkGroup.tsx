import { View, Text } from 'react-native';
import { CalendarDays, Briefcase, Building2 } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { useContactReview } from '../../Hooks/useContactReview';

type ContactWorkGroupProps = Pick<ReturnType<typeof useContactReview>, 'editing' | 'eventName' | 'form'>;

export function ContactWorkGroup({ editing, eventName, form }: ContactWorkGroupProps) {
  return (
    <>
      {/* GROUP 2: Work & Organization (Event, Title & Company in View Mode) */}
      {!editing && (eventName.trim() || form.title.trim() || form.company.trim()) && (
        <View className="rounded-2xl bg-card dark:bg-[#1c1c1e] border border-black/5 dark:border-white/10 overflow-hidden shadow-sm mb-3">
          {eventName.trim() ? (
            <View className="px-4 py-3 flex-row items-center justify-between">
              <View className="flex-1 pr-2">
                <Text className="text-xs font-medium text-textMuted dark:text-dark-textMuted">event</Text>
                <Text className="text-base text-textPrimary dark:text-dark-textPrimary mt-0.5 font-normal">
                  {eventName.trim()}
                </Text>
              </View>
              <CalendarDays color={Colors.light.tint} size={16} strokeWidth={2} />
            </View>
          ) : null}
          {eventName.trim() && (form.title.trim() || form.company.trim()) ? (
            <View className="h-[1px] bg-slate-100 dark:bg-slate-800/80 ml-4" />
          ) : null}
          {form.title.trim() && (
            <View className="px-4 py-3 flex-row items-center justify-between">
              <View className="flex-1 pr-2">
                <Text className="text-xs font-medium text-textMuted dark:text-dark-textMuted">job title</Text>
                <Text className="text-base text-textPrimary dark:text-dark-textPrimary mt-0.5 font-normal">
                  {form.title}
                </Text>
              </View>
              <Briefcase color={Colors.light.tint} size={16} strokeWidth={2} />
            </View>
          )}
          {form.title.trim() && form.company.trim() && (
            <View className="h-[1px] bg-slate-100 dark:bg-slate-800/80 ml-4" />
          )}
          {form.company.trim() && (
            <View className="px-4 py-3 flex-row items-center justify-between">
              <View className="flex-1 pr-2">
                <Text className="text-xs font-medium text-textMuted dark:text-dark-textMuted">company</Text>
                <Text className="text-base text-textPrimary dark:text-dark-textPrimary mt-0.5 font-normal">
                  {form.company}
                </Text>
              </View>
              <Building2 color={Colors.light.tint} size={16} strokeWidth={2} />
            </View>
          )}
        </View>
      )}
    </>
  );
}
