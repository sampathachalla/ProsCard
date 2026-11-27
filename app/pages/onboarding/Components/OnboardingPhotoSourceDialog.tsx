import { useRef } from 'react';
import { Modal, Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, Image as ImageIcon } from 'lucide-react-native';
import { Button } from '@/common/ui/Button';
import { Text } from '@/common/ui/Text';

type PhotoSource = 'camera' | 'library';

type Props = {
  title: string;
  visible: boolean;
  onClose: () => void;
  onSelect: (source: PhotoSource) => void;
};

export function OnboardingPhotoSourceDialog({ title, visible, onClose, onSelect }: Props) {
  const pendingSource = useRef<PhotoSource | null>(null);

  const select = (source: PhotoSource) => {
    if (pendingSource.current) return;
    pendingSource.current = source;
    onClose();
    if (Platform.OS !== 'ios') {
      pendingSource.current = null;
      onSelect(source);
    }
  };

  const handleDismiss = () => {
    const source = pendingSource.current;
    pendingSource.current = null;
    if (source) onSelect(source);
  };

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose} onDismiss={handleDismiss}>
      <SafeAreaView className="flex-1 items-center justify-center bg-black/65 px-5">
        <View
          accessibilityViewIsModal
          onAccessibilityEscape={onClose}
          className="w-full max-w-md rounded-3xl border border-slate-200 bg-card p-5 shadow-xl dark:border-slate-700 dark:bg-dark-card"
        >
          <Text accessibilityRole="header" variant="heading">{title}</Text>
          <Text variant="none" className="mt-2 text-base text-textMuted dark:text-dark-textMuted">
            Choose a photo source.
          </Text>
          <View className="mt-5 gap-2">
            <Button label="Photo Library" icon={ImageIcon} size="md" onPress={() => select('library')} />
            <Button label="Take Photo" icon={Camera} variant="secondary" size="md" onPress={() => select('camera')} />
            <Button label="Cancel" variant="ghost" size="md" onPress={onClose} />
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}
