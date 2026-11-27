import { View, Text } from 'react-native';
import { AlertCircle } from 'lucide-react-native';
import type { useContactReview } from '../../Hooks/useContactReview';

type ContactNoticesProps = Pick<ReturnType<typeof useContactReview>, 'notice'>;

export function ContactNotices({ notice }: ContactNoticesProps) {
  if (notice?.tone !== 'warning') return null;

  return (
    <View className="mb-4 flex-row items-center rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3">
      <AlertCircle color="#D97706" size={16} />
      <Text className="ml-2.5 flex-1 text-xs font-medium text-textPrimary dark:text-dark-textPrimary">
        {notice.text}
      </Text>
    </View>
  );
}
