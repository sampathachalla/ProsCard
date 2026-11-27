import { Modal, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Trash2 } from 'lucide-react-native';
import { Button } from '@/common/ui/Button';
import { Text } from '@/common/ui/Text';

type DeleteAccountDialogProps = {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteAccountDialog({ visible, onCancel, onConfirm }: DeleteAccountDialogProps) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onCancel}>
      <SafeAreaView className="flex-1 items-center justify-center bg-black/65 px-5">
        <View
          accessibilityViewIsModal
          onAccessibilityEscape={onCancel}
          className="w-full max-w-md rounded-3xl border border-slate-200 bg-card p-5 shadow-xl dark:border-slate-700 dark:bg-dark-card"
        >
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            className="size-12 items-center justify-center rounded-2xl bg-rose-50 dark:bg-rose-950/40"
          >
            <Trash2 color="#e11d48" size={22} />
          </View>
          <Text accessibilityRole="header" variant="heading" className="mt-4">
            Delete account?
          </Text>
          <Text variant="none" className="mt-2 text-base leading-6 text-textMuted dark:text-dark-textMuted">
            This permanently deletes your account, profile, cards, contacts and uploaded images. This cannot be undone.
          </Text>

          <View className="mt-5 gap-2">
            <Button label="Cancel" variant="secondary" size="md" onPress={onCancel} />
            <Pressable
              accessibilityRole="button"
              onPress={onConfirm}
              className="min-h-12 items-center justify-center rounded-2xl bg-rose-700 px-5 py-3 active:opacity-75"
            >
              <Text variant="none" className="text-base font-semibold text-white">Delete account</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}
