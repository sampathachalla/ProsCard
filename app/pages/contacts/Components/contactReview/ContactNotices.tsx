import { View, Text, Platform } from 'react-native';
import { AlertCircle, IdCard, Sparkles } from 'lucide-react-native';
import { useContactReview } from '../../Hooks/useContactReview';

const AutofillIcon = Platform.OS === 'android' ? IdCard : Sparkles;

type ContactNoticesProps = Pick<ReturnType<typeof useContactReview>, 'notice'>;

export function ContactNotices({ notice }: ContactNoticesProps) {
  return (
    <>
      {/* ===================== NOTICES & AUTOFILL ===================== */}
      {notice ? (
        <View
          className={`mb-4 flex-row items-center rounded-2xl px-4 py-3 border ${
            notice.tone === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/20'
              : 'bg-amber-500/10 border-amber-500/20'
          }`}
        >
          {notice.tone === 'success' ? <AutofillIcon color="#059669" size={16} /> : <AlertCircle color="#D97706" size={16} />}
          <Text className="ml-2.5 flex-1 text-xs font-medium text-textPrimary dark:text-dark-textPrimary">
            {notice.text}
          </Text>
        </View>
      ) : null}
    </>
  );
}
