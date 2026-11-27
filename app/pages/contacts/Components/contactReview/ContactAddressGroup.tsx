import { View, TouchableOpacity, Text, TextInput } from 'react-native';
import { MapPin } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { useContactReview } from '../../Hooks/useContactReview';

type ContactAddressGroupProps = Pick<ReturnType<typeof useContactReview>, 'editing' | 'form' | 'openLink' | 'autoFilled' | 'setField'>;

export function ContactAddressGroup({ editing, form, openLink, autoFilled, setField }: ContactAddressGroupProps) {
  return (
    <>
      {/* GROUP 3: Address */}
      {(editing || form.address.trim()) && (
        <View className={editing ? 'w-full' : 'rounded-2xl bg-card dark:bg-dark-card border border-black/5 dark:border-white/10 overflow-hidden mb-3'}>
          <TouchableOpacity
            disabled={editing || !form.address.trim()}
            onPress={() => {
              const query = encodeURIComponent(form.address.trim());
              openLink(`https://maps.apple.com/?q=${query}`, `Could not open maps for ${form.address}`);
            }}
            className={editing ? 'w-full' : 'px-4 py-3 flex-row items-center justify-between active:bg-black/5 dark:active:bg-white/5'}
          >
            <View className={editing ? 'w-full' : 'flex-1 pr-2'}>
              <View className={editing ? 'mb-2' : 'flex-row items-center'}>
                {!editing ? <MapPin color={autoFilled.includes('address') ? '#059669' : Colors.light.tint} size={13} strokeWidth={2.2} /> : null}
                <Text className={editing ? 'text-[14px] font-normal text-slate-500 dark:text-slate-400' : 'ml-1.5 text-xs font-medium text-primary dark:text-[#38bdf8]'}>Address</Text>
              </View>
              {editing ? (
                <TextInput
                  accessibilityLabel="Address"
                  value={form.address}
                  onChangeText={(v) => setField('address', v)}
                  placeholder="Add address"
                  placeholderTextColor="#64748b"
                  multiline
                  className="min-h-[72px] w-full rounded-lg border border-transparent bg-slate-100 px-4 py-3 text-[16px] font-normal text-textPrimary dark:bg-dark-card dark:text-dark-textPrimary"
                  style={{ textAlignVertical: 'top' }}
                />
              ) : (
                <Text className="text-base text-textPrimary dark:text-dark-textPrimary mt-0.5 font-normal">
                  {form.address}
                </Text>
              )}
            </View>
            {!editing && form.address.trim() ? (
              <MapPin color={Colors.light.tint} size={16} strokeWidth={2} />
            ) : null}
          </TouchableOpacity>
        </View>
      )}
    </>
  );
}
