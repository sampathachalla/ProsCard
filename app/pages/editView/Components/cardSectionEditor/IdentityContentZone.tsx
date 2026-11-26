import { type IdentityImageField, IDENTITY_IMAGE_OPTIONS, CARD_TAG_ICONS } from '../../Config/cardSectionEditorConfig';
import { ImageUploadField } from '@/common/ui/ImageUploadField';
import { fitCardText, CARD_TEXT_LIMITS } from '@/utils/cardTextLayout';
import { CardEditorFieldGroup } from './CardEditorFieldGroup';
import { Tag, ChevronLeft, Image as ImageIcon, Upload } from 'lucide-react-native';
import { View, Pressable } from 'react-native';
import { CARD_TAG_OPTIONS } from '@/pages/cards/types/card.types';
import { Text } from '@/common/ui/Text';
import { MediaImage } from '@/common/ui/MediaImage';
import type { EditorContentProps } from '../../types/cardSectionEditor.types';

type IdentityImageFieldEditorProps = Pick<EditorContentProps, 'getFieldValue' | 'onFieldChange'> & { fieldId: IdentityImageField };

export function IdentityImageFieldEditor({ fieldId, getFieldValue, onFieldChange }: IdentityImageFieldEditorProps) {
  const option = IDENTITY_IMAGE_OPTIONS.find((item) => item.id === fieldId)!;
  return (
    <ImageUploadField
      label={option.label}
      description={option.description}
      variant={option.variant}
      value={getFieldValue(option.id)}
      onChange={(uri) => onFieldChange(option.id, uri)}
      onLogoCompanyName={option.id === 'logo'
        ? (companyName) => onFieldChange('company', fitCardText(companyName, CARD_TEXT_LIMITS.company))
        : undefined}
      onRemove={() => onFieldChange(option.id, '')}
    />
  );
}

type CardTagSelectorProps = Pick<EditorContentProps, 'cardTagRequired' | 'cardTagRequiredError' | 'cardTagValue' | 'onFieldChange'>;

export function CardTagSelector({ cardTagRequired, cardTagRequiredError, cardTagValue, onFieldChange }: CardTagSelectorProps) {
  return (
    <CardEditorFieldGroup
      title={`Card tag${cardTagRequired ? ' *' : ''}`}
      description={
        cardTagRequired
          ? 'Required when creating a card. Choose one tag; selecting another replaces it.'
          : 'Choose one tag for this card. Selecting another replaces it.'
      }
      icon={Tag}
    >
      <View
        className={`flex-row flex-wrap gap-2 rounded-2xl ${cardTagRequiredError ? 'border border-rose-500 bg-rose-50 p-3 dark:bg-rose-950/20' : ''}`}
      >
        {CARD_TAG_OPTIONS.map((tag) => {
          const selected = cardTagValue === tag;
          const TagIcon = CARD_TAG_ICONS[tag];
          return (
            <Pressable
              accessibilityLabel={`${selected ? 'Selected' : 'Select'} ${tag} card tag`}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              className={`min-h-[40px] flex-row items-center rounded-full border px-3.5 active:opacity-70 ${
                selected
                  ? 'border-primary bg-blue-50 dark:border-dark-primary dark:bg-blue-950/40'
                  : 'border-slate-200 bg-card dark:border-slate-700 dark:bg-dark-card'
              }`}
              key={tag}
              onPress={() => {
                if (!selected) onFieldChange('cardTag', tag);
              }}
            >
              <TagIcon color={selected ? '#3b82f6' : '#64748b'} size={15} strokeWidth={2.3} />
              <Text className={`ml-1.5 text-sm font-bold ${selected ? 'text-primary dark:text-dark-primary' : ''}`}>
                {tag}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {cardTagRequiredError ? (
        <Text
          accessibilityLiveRegion="polite"
          className="mt-2 text-sm font-bold text-rose-600 dark:text-rose-400"
        >
          Select a card tag before continuing.
        </Text>
      ) : null}
    </CardEditorFieldGroup>
  );
}

type CompactIdentityContentProps = Pick<
  EditorContentProps,
  | 'selectedIdentityImage'
  | 'setSelectedIdentityImage'
  | 'editBarCollapsed'
  | 'getFieldValue'
  | 'cardTagSelector'
  | 'onFieldChange'
>;

export function CompactIdentityContent({
  selectedIdentityImage,
  setSelectedIdentityImage,
  editBarCollapsed,
  getFieldValue,
  cardTagSelector,
  onFieldChange,
}: CompactIdentityContentProps) {
  return (
    <View>
      {selectedIdentityImage ? (
        <>
          <Pressable
            accessibilityLabel="Back to image selection"
            accessibilityRole="button"
            onPress={() => setSelectedIdentityImage(null)}
            className="mb-3 self-start flex-row items-center rounded-full border border-slate-200 bg-card px-3 py-2 active:opacity-70 dark:border-slate-700 dark:bg-dark-card"
          >
            <ChevronLeft color="#3b82f6" size={18} />
            <Text className="ml-1.5 text-sm font-bold text-primary dark:text-dark-primary">Back to images</Text>
          </Pressable>
          <IdentityImageFieldEditor fieldId={selectedIdentityImage} getFieldValue={getFieldValue} onFieldChange={onFieldChange} />
        </>
      ) : (
        <View>
          <Pressable
            accessibilityLabel="Edit Cover Photo"
            accessibilityRole="button"
            onPress={() => setSelectedIdentityImage('coverPhoto')}
            className={`mb-2.5 overflow-hidden rounded-2xl border border-slate-200 bg-card active:border-primary dark:border-slate-700 dark:bg-dark-card ${
              editBarCollapsed ? 'h-28' : 'h-20'
            }`}
          >
            {getFieldValue('coverPhoto') ? (
              <MediaImage sourceUrl={getFieldValue('coverPhoto')} contentFit="cover" style={{ width: '100%', height: '100%' }} />
            ) : (
              <View className="h-full items-center justify-center">
                <ImageIcon color="#3b82f6" size={22} />
              </View>
            )}
            <View className="absolute right-2 top-2 h-8 w-8 items-center justify-center rounded-full bg-black/60">
              <Upload color="#ffffff" size={16} strokeWidth={2.4} />
            </View>
            <View className="absolute inset-x-0 bottom-0 bg-black/55 px-3 py-2">
              <Text className="text-xs font-bold text-white">Cover Photo</Text>
            </View>
          </Pressable>
          <View className="flex-row gap-2.5">
            {IDENTITY_IMAGE_OPTIONS.filter((option) => option.id !== 'coverPhoto').map((option) => {
              const imageUri = getFieldValue(option.id);
              return (
                <Pressable
                  key={option.id}
                  accessibilityLabel={`Edit ${option.label}`}
                  accessibilityRole="button"
                  onPress={() => setSelectedIdentityImage(option.id)}
                  className={`min-w-0 flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-card active:border-primary dark:border-slate-700 dark:bg-dark-card ${
                    editBarCollapsed ? 'h-32' : 'h-24'
                  }`}
                >
                  {imageUri ? (
                    <MediaImage sourceUrl={imageUri} contentFit={option.variant === 'logo' ? 'contain' : 'cover'} style={{ width: '100%', height: '100%' }} />
                  ) : (
                    <View className="h-full items-center justify-center">
                      <ImageIcon color="#3b82f6" size={21} />
                    </View>
                  )}
                  <View className="absolute right-2 top-2 h-8 w-8 items-center justify-center rounded-full bg-black/60">
                    <Upload color="#ffffff" size={16} strokeWidth={2.4} />
                  </View>
                  <View className="absolute inset-x-0 bottom-0 bg-black/55 px-2.5 py-2">
                    <Text className="text-center text-xs font-bold text-white" numberOfLines={1}>
                      {option.label}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}
      {!selectedIdentityImage ? <View className="mt-3">{cardTagSelector}</View> : null}
    </View>
  );
}

type IdentityContentProps = Pick<EditorContentProps, 'cardTagSelector' | 'getFieldValue' | 'onFieldChange'>;

export function IdentityContent({ cardTagSelector, getFieldValue, onFieldChange }: IdentityContentProps) {
  return (
    <View>
      {cardTagSelector}

      <ImageUploadField
        label="Cover Photo"
        description="Hero image shown at the top of your identity section."
        variant="banner"
        value={getFieldValue('coverPhoto')}
        onChange={(uri) => onFieldChange('coverPhoto', uri)}
        onRemove={() => onFieldChange('coverPhoto', '')}
      />

      <ImageUploadField
        label="Profile Photo"
        description="Your headshot or avatar on the card."
        variant="avatar"
        value={getFieldValue('profilePhoto')}
        onChange={(uri) => onFieldChange('profilePhoto', uri)}
        onRemove={() => onFieldChange('profilePhoto', '')}
      />

      <ImageUploadField
        label="Company Logo"
        description="Company or personal mark displayed on the card."
        variant="logo"
        value={getFieldValue('logo')}
        onChange={(uri) => onFieldChange('logo', uri)}
        onLogoCompanyName={(companyName) => onFieldChange('company', fitCardText(companyName, CARD_TEXT_LIMITS.company))}
        onRemove={() => onFieldChange('logo', '')}
      />
    </View>
  );
}
