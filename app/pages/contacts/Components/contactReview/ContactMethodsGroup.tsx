import { View, TouchableOpacity, Text, TextInput } from 'react-native';
import { Phone, Mail, Globe } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { useContactReview } from '../../Hooks/useContactReview';

type ContactMethodsGroupProps = Pick<ReturnType<typeof useContactReview>, 'editing' | 'form' | 'cleanedPhone' | 'openLink' | 'autoFilled' | 'setField' | 'cleanedSecondaryPhone' | 'cleanedEmail' | 'errors' | 'formattedWebsiteUrl' | 'mode' | 'card'>;

export function ContactMethodsGroup({
  editing,
  form,
  cleanedPhone,
  openLink,
  autoFilled,
  setField,
  cleanedSecondaryPhone,
  cleanedEmail,
  errors,
  formattedWebsiteUrl,
  mode,
  card,
}: ContactMethodsGroupProps) {
  const showPrimaryPhone = editing || Boolean(form.phone.trim());
  const isScanReview = mode === 'create' && card !== null;
  const showSecondaryPhone = Boolean(form.secondaryPhone.trim())
    || (editing && (!isScanReview || autoFilled.includes('secondaryPhone')));

  return (
    <>
      {/* GROUP 1: Contact Methods (Phone, Email, Website) */}
      {(editing || form.phone.trim() || form.secondaryPhone.trim() || form.email.trim() || form.website.trim()) && (
        <View className={editing ? 'w-full gap-4' : 'rounded-2xl bg-card dark:bg-dark-card border border-black/5 dark:border-white/10 overflow-hidden mb-3'}>
          {/* Phone */}
          {showPrimaryPhone && (
            <TouchableOpacity
              disabled={editing || !form.phone.trim()}
              onPress={() => cleanedPhone && openLink(`tel:${cleanedPhone}`, `Could not call ${form.phone}`)}
              className={editing ? 'w-full' : 'px-4 py-3 flex-row items-center justify-between active:bg-black/5 dark:active:bg-white/5'}
            >
              <View className={editing ? 'w-full' : 'flex-1 pr-2'}>
                <View className={editing ? 'mb-2' : 'flex-row items-center'}>
                  {!editing ? <Phone color={autoFilled.includes('phone') ? '#059669' : Colors.light.tint} size={13} strokeWidth={2.2} /> : null}
                  <Text className={editing ? 'text-[14px] font-normal text-slate-500 dark:text-slate-400' : 'ml-1.5 text-xs font-medium text-primary dark:text-[#38bdf8]'}>Phone</Text>
                </View>
                {editing ? (
                  <TextInput
                    accessibilityLabel="Phone"
                    value={form.phone}
                    onChangeText={(v) => setField('phone', v)}
                    placeholder="Add phone"
                    placeholderTextColor="#64748b"
                    keyboardType="phone-pad"
                    className="min-h-[54px] w-full rounded-lg border border-transparent bg-slate-100 px-4 py-3 text-[16px] font-normal text-textPrimary dark:bg-dark-card dark:text-dark-textPrimary"
                  />
                ) : (
                  <Text className="text-base text-textPrimary dark:text-dark-textPrimary mt-0.5 font-normal">
                    {form.phone}
                  </Text>
                )}
              </View>
              {!editing && form.phone.trim() ? (
                <Phone color={Colors.light.tint} size={16} strokeWidth={2} />
              ) : null}
            </TouchableOpacity>
          )}

          {showSecondaryPhone && (
            <>
              {!editing && showPrimaryPhone ? <View className="h-[1px] bg-slate-100 dark:bg-slate-800/80 ml-4" /> : null}
              <TouchableOpacity
                disabled={editing || !form.secondaryPhone.trim()}
                onPress={() => cleanedSecondaryPhone && openLink(`tel:${cleanedSecondaryPhone}`, `Could not call ${form.secondaryPhone}`)}
                className={editing ? 'w-full' : 'px-4 py-3 flex-row items-center justify-between active:bg-black/5 dark:active:bg-white/5'}
              >
                <View className={editing ? 'w-full' : 'flex-1 pr-2'}>
                  <View className={editing ? 'mb-2' : 'flex-row items-center'}>
                    {!editing ? <Phone color={autoFilled.includes('secondaryPhone') ? '#059669' : Colors.light.tint} size={13} strokeWidth={2.2} /> : null}
                    <Text className={editing ? 'text-[14px] font-normal text-slate-500 dark:text-slate-400' : 'ml-1.5 text-xs font-medium text-primary dark:text-[#38bdf8]'}>Secondary Phone</Text>
                  </View>
                  {editing ? (
                    <TextInput accessibilityLabel="Secondary Phone" value={form.secondaryPhone} onChangeText={(v) => setField('secondaryPhone', v)} placeholder="Add second phone" placeholderTextColor="#64748b" keyboardType="phone-pad" className="min-h-[54px] w-full rounded-lg border border-transparent bg-slate-100 px-4 py-3 text-[16px] font-normal text-textPrimary dark:bg-dark-card dark:text-dark-textPrimary" />
                  ) : <Text className="text-base text-textPrimary dark:text-dark-textPrimary mt-0.5 font-normal">{form.secondaryPhone}</Text>}
                </View>
                {!editing && form.secondaryPhone.trim() ? <Phone color={Colors.light.tint} size={16} strokeWidth={2} /> : null}
              </TouchableOpacity>
            </>
          )}

          {/* Divider */}
          {!editing && (showPrimaryPhone || showSecondaryPhone) && Boolean(form.email.trim() || form.website.trim()) && (
            <View className="h-[1px] bg-slate-100 dark:bg-slate-800/80 ml-4" />
          )}

          {/* Email */}
          {(editing || form.email.trim()) && (
            <TouchableOpacity
              disabled={editing || !form.email.trim()}
              onPress={() => cleanedEmail && openLink(`mailto:${cleanedEmail}`, `Could not email ${form.email}`)}
              className={editing ? 'w-full' : 'px-4 py-3 flex-row items-center justify-between active:bg-black/5 dark:active:bg-white/5'}
            >
              <View className={editing ? 'w-full' : 'flex-1 pr-2'}>
                <View className={editing ? 'mb-2' : 'flex-row items-center'}>
                  {!editing ? <Mail color={autoFilled.includes('email') ? '#059669' : Colors.light.tint} size={13} strokeWidth={2.2} /> : null}
                  <Text className={editing ? 'text-[14px] font-normal text-slate-500 dark:text-slate-400' : 'ml-1.5 text-xs font-medium text-primary dark:text-[#38bdf8]'}>Email</Text>
                </View>
                {editing ? (
                  <TextInput
                    accessibilityLabel="Email"
                    value={form.email}
                    onChangeText={(v) => setField('email', v)}
                    placeholder="Add email"
                    placeholderTextColor="#64748b"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    className="min-h-[54px] w-full rounded-lg border border-transparent bg-slate-100 px-4 py-3 text-[16px] font-normal text-textPrimary dark:bg-dark-card dark:text-dark-textPrimary"
                  />
                ) : (
                  <Text className="text-base text-textPrimary dark:text-dark-textPrimary mt-0.5 font-normal">
                    {form.email}
                  </Text>
                )}
                {errors.email && <Text className="mt-1 text-xs text-red-500">{errors.email}</Text>}
              </View>
              {!editing && form.email.trim() ? (
                <Mail color={Colors.light.tint} size={16} strokeWidth={2} />
              ) : null}
            </TouchableOpacity>
          )}

          {/* Divider */}
          {!editing && Boolean(form.email.trim() && form.website.trim()) && (
            <View className="h-[1px] bg-slate-100 dark:bg-slate-800/80 ml-4" />
          )}

          {/* Website */}
          {(editing || form.website.trim()) && (
            <TouchableOpacity
              disabled={editing || !formattedWebsiteUrl}
              onPress={() => formattedWebsiteUrl && openLink(formattedWebsiteUrl, `Could not open ${form.website}`)}
              className={editing ? 'w-full' : 'px-4 py-3 flex-row items-center justify-between active:bg-black/5 dark:active:bg-white/5'}
            >
              <View className={editing ? 'w-full' : 'flex-1 pr-2'}>
                <View className={editing ? 'mb-2' : 'flex-row items-center'}>
                  {!editing ? <Globe color={autoFilled.includes('website') ? '#059669' : Colors.light.tint} size={13} strokeWidth={2.2} /> : null}
                  <Text className={editing ? 'text-[14px] font-normal text-slate-500 dark:text-slate-400' : 'ml-1.5 text-xs font-medium text-primary dark:text-[#38bdf8]'}>Website</Text>
                </View>
                {editing ? (
                  <TextInput
                    accessibilityLabel="Website"
                    value={form.website}
                    onChangeText={(v) => setField('website', v)}
                    placeholder="Add website URL"
                    placeholderTextColor="#64748b"
                    keyboardType="url"
                    autoCapitalize="none"
                    autoCorrect={false}
                    className="min-h-[54px] w-full rounded-lg border border-transparent bg-slate-100 px-4 py-3 text-[16px] font-normal text-textPrimary dark:bg-dark-card dark:text-dark-textPrimary"
                  />
                ) : (
                  <Text className="text-base text-primary dark:text-[#38bdf8] mt-0.5 font-normal">
                    {form.website}
                  </Text>
                )}
              </View>
              {!editing && formattedWebsiteUrl ? (
                <Globe color={Colors.light.tint} size={16} strokeWidth={2} />
              ) : null}
            </TouchableOpacity>
          )}
        </View>
      )}
    </>
  );
}
