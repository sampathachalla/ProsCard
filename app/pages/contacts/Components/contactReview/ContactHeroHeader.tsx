import { View, Text, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { Camera, UserPlus } from 'lucide-react-native';
import { CONTACT_TEXT_LIMITS } from '@/utils/cardTextLayout';
import { useContactReview } from '../../Hooks/useContactReview';

type ContactHeroHeaderProps = Pick<ReturnType<typeof useContactReview>, 'avatarBg' | 'initials' | 'editing' | 'reading' | 'replaceCard' | 'form' | 'setField' | 'errors' | 'showEvent' | 'eventName' | 'setEventName' | 'savingToPhone' | 'handleSaveToPhoneContacts'>;

export function ContactHeroHeader({
  avatarBg,
  initials,
  editing,
  reading,
  replaceCard,
  form,
  setField,
  errors,
  showEvent,
  eventName,
  setEventName,
  savingToPhone,
  handleSaveToPhoneContacts,
}: ContactHeroHeaderProps) {
  return (
    <>
      {/* ===================== HERO PROFILE HEADER ===================== */}
      <View className="items-center justify-center pt-2 pb-5">
        {/* Avatar Circle */}
        <View className="relative">
          <View
            className="w-24 h-24 rounded-full items-center justify-center shadow-md"
            style={{ backgroundColor: avatarBg }}
          >
            <Text className="text-white text-3xl font-bold tracking-wider">{initials}</Text>
          </View>

          {editing && !reading && (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Scan or change business card photo"
              onPress={() => { void replaceCard('scan'); }}
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary items-center justify-center border-2 border-background dark:border-dark-background shadow-sm"
            >
              <Camera color="#FFFFFF" size={15} strokeWidth={2.2} />
            </TouchableOpacity>
          )}
        </View>

        {/* Name & Title in View / Edit Mode */}
        {editing ? (
          <View className="mt-5 w-full">
            <View className="mb-4 w-full">
              <Text className="mb-2 text-[14px] font-normal text-slate-500 dark:text-slate-400">
                Full Name *
              </Text>
              <TextInput
                value={form.name}
                maxLength={CONTACT_TEXT_LIMITS.name}
                onChangeText={(value) => setField('name', value)}
                placeholder="Full Name"
                placeholderTextColor="#64748b"
                autoCapitalize="words"
                className={`min-h-[54px] w-full rounded-lg border px-4 py-3 text-[16px] font-normal text-textPrimary dark:text-dark-textPrimary ${
                  errors.name
                    ? 'border-red-500 bg-red-50/80 dark:border-red-500/60 dark:bg-red-950/30'
                    : 'border-transparent bg-slate-100 dark:bg-dark-card'
                }`}
              />
              {errors.name && <Text className="mt-1.5 text-xs text-red-500">{errors.name}</Text>}
            </View>

            <View className="mb-4 w-full">
              <Text className="mb-2 text-[14px] font-normal text-slate-500 dark:text-slate-400">
                Job Title
              </Text>
              <TextInput
                value={form.title}
                maxLength={CONTACT_TEXT_LIMITS.title}
                onChangeText={(value) => setField('title', value)}
                placeholder="Job Title"
                placeholderTextColor="#64748b"
                className="min-h-[54px] w-full rounded-lg border border-transparent bg-slate-100 px-4 py-3 text-[16px] font-normal text-textPrimary dark:bg-dark-card dark:text-dark-textPrimary"
              />
            </View>

            <View className="mb-2 w-full">
              <Text className="mb-2 text-[14px] font-normal text-slate-500 dark:text-slate-400">
                Company Name
              </Text>
              <TextInput
                value={form.company}
                maxLength={CONTACT_TEXT_LIMITS.company}
                onChangeText={(value) => setField('company', value)}
                placeholder="Company Name"
                placeholderTextColor="#64748b"
                className="min-h-[54px] w-full rounded-lg border border-transparent bg-slate-100 px-4 py-3 text-[16px] font-normal text-textPrimary dark:bg-dark-card dark:text-dark-textPrimary"
              />
            </View>

            {showEvent ? (
              <View className="mt-2 mb-2 w-full">
                <Text className="mb-2 text-[14px] font-normal text-slate-500 dark:text-slate-400">
                  Event
                </Text>
                <TextInput
                  value={eventName}
                  maxLength={CONTACT_TEXT_LIMITS.eventName}
                  onChangeText={(value) => setEventName(value.slice(0, CONTACT_TEXT_LIMITS.eventName))}
                  placeholder="Event name"
                  placeholderTextColor="#64748b"
                  autoCapitalize="words"
                  className="min-h-[54px] w-full rounded-lg border border-transparent bg-slate-100 px-4 py-3 text-[16px] font-normal text-textPrimary dark:bg-dark-card dark:text-dark-textPrimary"
                />
              </View>
            ) : null}
          </View>
        ) : (
          <View className="items-center mt-3 px-4 w-full">
            <Text numberOfLines={2} className="text-2xl font-bold text-textPrimary dark:text-dark-textPrimary text-center">
              {form.name || 'Unnamed Contact'}
            </Text>
            {(form.title.trim() || form.company.trim()) ? (
              <Text numberOfLines={2} className="mt-1 text-sm font-medium text-textMuted dark:text-dark-textMuted text-center">
                {[form.title.trim(), form.company.trim()].filter(Boolean).join(' · ')}
              </Text>
            ) : null}

            {/* Save to Phone Contacts Button */}
            <View className="mt-4 w-full max-w-sm">
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Save contact to phone contacts"
                disabled={savingToPhone}
                onPress={handleSaveToPhoneContacts}
                activeOpacity={0.8}
                className="flex-row items-center justify-center py-3.5 px-6 rounded-2xl bg-primary shadow-sm"
              >
                {savingToPhone ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <>
                    <UserPlus color="#FFFFFF" size={18} strokeWidth={2.4} />
                    <Text className="ml-2 font-semibold text-white text-base">
                      Save to Phone Contacts
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </>
  );
}
