import { View, Text, TextInput } from 'react-native';
import { Notebook } from 'lucide-react-native';
import { useContactReview } from '../../Hooks/useContactReview';

type ContactNotesGroupProps = Pick<ReturnType<typeof useContactReview>, 'editing' | 'form' | 'setField'>;

export function ContactNotesGroup({ editing, form, setField }: ContactNotesGroupProps) {
  return (
    <>
      {/* GROUP 4: Notes */}
      {(editing || form.notes.trim()) && (
        <View className={editing ? 'w-full' : 'rounded-2xl bg-card dark:bg-dark-card border border-black/5 dark:border-white/10 overflow-hidden mb-3'}>
          <View className={editing ? 'w-full' : 'px-4 py-3'}>
            <View className={editing ? 'mb-2' : 'flex-row items-center'}>
              {!editing ? <Notebook color="#94a3b8" size={13} strokeWidth={2.2} /> : null}
              <Text className={editing ? 'text-[14px] font-normal text-slate-500 dark:text-slate-400' : 'ml-1.5 text-xs font-medium text-textMuted dark:text-dark-textMuted'}>Notes</Text>
            </View>
            {editing ? (
              <TextInput
                accessibilityLabel="Notes"
                value={form.notes}
                onChangeText={(v) => setField('notes', v)}
                placeholder="Add notes about this contact..."
                placeholderTextColor="#64748b"
                multiline
                numberOfLines={3}
                className="min-h-[88px] w-full rounded-lg border border-transparent bg-slate-100 px-4 py-3 text-[16px] font-normal text-textPrimary dark:bg-dark-card dark:text-dark-textPrimary"
                style={{ textAlignVertical: 'top' }}
              />
            ) : (
              <Text className="text-base text-textPrimary dark:text-dark-textPrimary mt-1 font-normal leading-relaxed">
                {form.notes}
              </Text>
            )}
          </View>
        </View>
      )}
    </>
  );
}
