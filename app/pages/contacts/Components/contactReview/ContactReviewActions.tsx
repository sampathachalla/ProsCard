import { View, TouchableOpacity, ActivityIndicator, Text } from 'react-native';
import { Button } from '@/common/ui/Button';
import { Check, Trash2 } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { useContactReview } from '../../Hooks/useContactReview';

type ContactReviewActionsProps = Pick<ReturnType<typeof useContactReview>, 'editing' | 'mode' | 'saving' | 'busy' | 'showDuplicateActions' | 'replacementContact' | 'save' | 'onDelete' | 'confirmDelete' | 'deleting'>;

export function ContactReviewActions({
  editing,
  mode,
  saving,
  busy,
  showDuplicateActions,
  replacementContact,
  save,
  onDelete,
  confirmDelete,
  deleting,
}: ContactReviewActionsProps) {
  return (
    <>
      {/* ===================== BOTTOM ACTION BUTTONS (EDIT MODE) ===================== */}
      {editing && (
        <View className="mt-2 mb-6">
          <Button
            label={mode === 'create' ? 'Save Contact' : 'Save Changes'}
            icon={Check}
            loading={saving}
            disabled={(busy && !saving) || (showDuplicateActions && !replacementContact)}
            onPress={save}
          />

          {onDelete && (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Delete contact"
              disabled={busy}
              onPress={confirmDelete}
              className="mt-3 min-h-[48px] flex-row items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 active:bg-red-500/20"
              style={busy && !deleting ? { opacity: 0.5 } : undefined}
            >
              {deleting ? (
                <ActivityIndicator color={Colors.palette.error} />
              ) : (
                <>
                  <Trash2 color={Colors.palette.error} size={16} strokeWidth={2} />
                  <Text className="ml-2 font-semibold text-red-500 text-sm">Delete Contact</Text>
                </>
              )}
            </TouchableOpacity>
          )}
        </View>
      )}
    </>
  );
}
