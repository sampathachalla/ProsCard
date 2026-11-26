import { View, Switch } from 'react-native';
import { Briefcase, UserRound, Quote, AlignLeft, Award } from 'lucide-react-native';
import { Text } from '@/common/ui/Text';
import { EditorInput } from './EditorInput';
import { CARD_TEXT_LIMITS } from '@/utils/cardTextLayout';
import { CardEditorFieldGroup } from './CardEditorFieldGroup';
import type { EditorContentProps } from '../../types/cardSectionEditor.types';

type CompactProfessionalContentProps = Pick<
  EditorContentProps,
  | 'professionalNameCountLabel'
  | 'getProfessionalNamePartLimit'
  | 'getFieldValue'
  | 'changeProfessionalNamePart'
  | 'onProfessionalFieldFocus'
  | 'onFieldChange'
  | 'accreditationCharacterLimit'
  | 'accreditationValue'
  | 'bioEnabled'
  | 'bioValue'
>;

export function CompactProfessionalContent({
  professionalNameCountLabel,
  getProfessionalNamePartLimit,
  getFieldValue,
  changeProfessionalNamePart,
  onProfessionalFieldFocus,
  onFieldChange,
  accreditationCharacterLimit,
  accreditationValue,
  bioEnabled,
  bioValue,
}: CompactProfessionalContentProps) {
  return (
    <View className="rounded-2xl border border-slate-200/90 bg-card p-4 shadow-sm dark:border-slate-800/90 dark:bg-[#0c1424]">
      {/* Header */}
      <View className="mb-3 flex-row items-center">
        <View className="mr-2.5 h-6 w-6 items-center justify-center rounded-lg bg-blue-500/10 dark:bg-blue-500/20">
          <Briefcase color="#3b82f6" size={14} />
        </View>
        <Text className="text-[11px] font-bold uppercase tracking-wider text-textMuted dark:text-slate-400">Professional Overview</Text>
        <Text className="ml-auto text-[10px] font-semibold text-textMuted dark:text-slate-400">Name {professionalNameCountLabel}</Text>
      </View>

      {/* Row 1: Name */}
      <View className="flex-row gap-2.5">
        <View className="flex-[0.8]">
          <EditorInput
            label="Prefix"
            maxLength={getProfessionalNamePartLimit('prefix')}
            showCharacterCount={false}
            value={getFieldValue('prefix')}
            onChangeText={(val) => changeProfessionalNamePart('prefix', val)}
            onFocus={onProfessionalFieldFocus}
            placeholder="Dr., Prof."
          />
        </View>
        <View className="flex-[1.5]">
          <EditorInput
            label="First Name"
            maxLength={getProfessionalNamePartLimit('firstName')}
            showCharacterCount={false}
            value={getFieldValue('firstName')}
            onChangeText={(val) => changeProfessionalNamePart('firstName', val)}
            onFocus={onProfessionalFieldFocus}
            placeholder="First name"
          />
        </View>
        <View className="flex-[1.5]">
          <EditorInput
            label="Last Name"
            maxLength={getProfessionalNamePartLimit('lastName')}
            showCharacterCount={false}
            value={getFieldValue('lastName')}
            onChangeText={(val) => changeProfessionalNamePart('lastName', val)}
            onFocus={onProfessionalFieldFocus}
            placeholder="Last name"
          />
        </View>
      </View>

      {/* Row 2: Role & Organization */}
      <View className="flex-row gap-2.5">
        <View className="flex-1">
          <EditorInput
            label="Job Title"
            maxLength={CARD_TEXT_LIMITS.title}
            value={getFieldValue('title')}
            onChangeText={(val) => onFieldChange('title', val)}
            onFocus={onProfessionalFieldFocus}
            placeholder="Founder & CEO"
          />
        </View>
        <View className="flex-1">
          <EditorInput
            label="Company"
            maxLength={CARD_TEXT_LIMITS.company}
            value={getFieldValue('company')}
            onChangeText={(val) => onFieldChange('company', val)}
            onFocus={onProfessionalFieldFocus}
            placeholder="VC Pros"
          />
        </View>
      </View>

      {/* Row 3: Accreditations */}
      <EditorInput
        label="Accreditations"
        maxLength={accreditationCharacterLimit}
        value={accreditationValue}
        onChangeText={(val) => onFieldChange('accreditations', val)}
        onFocus={onProfessionalFieldFocus}
        placeholder="e.g. MS, BTech, CPA"
      />
      <View className="mb-3 mt-1 flex-row items-center justify-between">
        <View className="mr-3 flex-1">
          <Text className="text-sm font-bold text-textPrimary dark:text-dark-textPrimary">Show bio</Text>
          <Text className="mt-0.5 text-xs leading-4 text-textMuted dark:text-slate-400">Display up to three lines below the tagline.</Text>
        </View>
        <Switch
          accessibilityLabel="Show biography on card"
          value={bioEnabled}
          onValueChange={(enabled) => onFieldChange('bioEnabled', enabled ? 'true' : 'false')}
          trackColor={{ false: '#cbd5e1', true: '#38bdf8' }}
          thumbColor="#ffffff"
        />
      </View>
      {bioEnabled ? (
        <EditorInput
          label="Biography"
          maxLength={CARD_TEXT_LIMITS.bio}
          minHeight={88}
          multiline
          size="base"
          value={bioValue}
          onChangeText={(val) => onFieldChange('bio', val)}
          onFocus={onProfessionalFieldFocus}
          placeholder="A concise professional biography..."
        />
      ) : null}
    </View>
  );
}

type ProfessionalContentProps = Pick<
  EditorContentProps,
  | 'professionalNameCountLabel'
  | 'getProfessionalNamePartLimit'
  | 'getFieldValue'
  | 'changeProfessionalNamePart'
  | 'onProfessionalFieldFocus'
  | 'onFieldChange'
  | 'taglineCharacterLimit'
  | 'taglineValue'
  | 'bioEnabled'
  | 'bioValue'
  | 'accreditationCharacterLimit'
  | 'accreditationValue'
>;

export function ProfessionalContent({
  professionalNameCountLabel,
  getProfessionalNamePartLimit,
  getFieldValue,
  changeProfessionalNamePart,
  onProfessionalFieldFocus,
  onFieldChange,
  taglineCharacterLimit,
  taglineValue,
  bioEnabled,
  bioValue,
  accreditationCharacterLimit,
  accreditationValue,
}: ProfessionalContentProps) {
  return (
    <View>
      {/* 1. Name & Honorifics */}
      <CardEditorFieldGroup title={`Professional Name (${professionalNameCountLabel})`} icon={UserRound}>
        <View className="flex-row gap-2.5">
          <View className="flex-[0.8]">
            <EditorInput
              label="Prefix"
              maxLength={getProfessionalNamePartLimit('prefix')}
              showCharacterCount={false}
              value={getFieldValue('prefix')}
              onChangeText={(val) => changeProfessionalNamePart('prefix', val)}
              onFocus={onProfessionalFieldFocus}
              placeholder="Dr., Prof."
            />
          </View>
          <View className="flex-[2]">
            <EditorInput
              label="First Name"
              maxLength={getProfessionalNamePartLimit('firstName')}
              showCharacterCount={false}
              value={getFieldValue('firstName')}
              onChangeText={(val) => changeProfessionalNamePart('firstName', val)}
              onFocus={onProfessionalFieldFocus}
              placeholder="First name"
            />
          </View>
        </View>

        <View className="flex-row gap-2.5">
          <View className="flex-[1]">
            <EditorInput
              label="Middle Name"
              maxLength={getProfessionalNamePartLimit('middleName')}
              showCharacterCount={false}
              value={getFieldValue('middleName')}
              onChangeText={(val) => changeProfessionalNamePart('middleName', val)}
              onFocus={onProfessionalFieldFocus}
              placeholder="Middle name"
            />
          </View>
          <View className="flex-[1.5]">
            <EditorInput
              label="Last Name"
              maxLength={getProfessionalNamePartLimit('lastName')}
              showCharacterCount={false}
              value={getFieldValue('lastName')}
              onChangeText={(val) => changeProfessionalNamePart('lastName', val)}
              onFocus={onProfessionalFieldFocus}
              placeholder="Last name"
            />
          </View>
        </View>

        <EditorInput
          label="Suffix / Post-nominal"
          maxLength={getProfessionalNamePartLimit('suffix')}
          showCharacterCount={false}
          value={getFieldValue('suffix')}
          onChangeText={(val) => changeProfessionalNamePart('suffix', val)}
          onFocus={onProfessionalFieldFocus}
          placeholder="e.g. PhD, Jr., III, MD"
        />
      </CardEditorFieldGroup>

      {/* 2. Role & Organization */}
      <CardEditorFieldGroup title="Job Title & Company" icon={Briefcase}>
        <EditorInput
          label="Job Title"
          maxLength={CARD_TEXT_LIMITS.title}
          value={getFieldValue('title')}
          onChangeText={(val) => onFieldChange('title', val)}
          onFocus={onProfessionalFieldFocus}
          placeholder="e.g. Founder & CEO"
        />
        <EditorInput
          label="Company Name"
          maxLength={CARD_TEXT_LIMITS.company}
          value={getFieldValue('company')}
          onChangeText={(val) => onFieldChange('company', val)}
          onFocus={onProfessionalFieldFocus}
          placeholder="e.g. VC Pros"
        />
      </CardEditorFieldGroup>

      {/* Tagline — shared with the About section, shown by layouts that feature it */}
      <CardEditorFieldGroup title="Tagline" icon={Quote}>
        <EditorInput
          label="Tagline"
          maxLength={taglineCharacterLimit}
          value={taglineValue}
          onChangeText={(val) => onFieldChange('tagline', val)}
          onFocus={onProfessionalFieldFocus}
          placeholder="e.g. Building thoughtful digital products"
        />
      </CardEditorFieldGroup>

      <CardEditorFieldGroup
        title="Biography"
        description="Optional supporting copy shown below the tagline, up to three lines."
        icon={AlignLeft}
        headerAccessory={(
          <Switch
            accessibilityLabel="Show biography on card"
            value={bioEnabled}
            onValueChange={(enabled) => onFieldChange('bioEnabled', enabled ? 'true' : 'false')}
            trackColor={{ false: '#cbd5e1', true: '#38bdf8' }}
            thumbColor="#ffffff"
          />
        )}
      >
        {bioEnabled ? (
          <EditorInput
            label="Biography"
            maxLength={CARD_TEXT_LIMITS.bio}
            minHeight={104}
            multiline
            size="base"
            value={bioValue}
            onChangeText={(val) => onFieldChange('bio', val)}
            onFocus={onProfessionalFieldFocus}
            placeholder="A concise professional biography..."
          />
        ) : (
          <Text className="text-sm leading-5 text-textMuted dark:text-slate-400">Enable the bio to add supporting professional context.</Text>
        )}
      </CardEditorFieldGroup>

      {/* 3. Credentials */}
      <CardEditorFieldGroup title="Credentials" icon={Award}>
        <EditorInput
          label="Accreditations & Certifications"
          maxLength={accreditationCharacterLimit}
          value={accreditationValue}
          onChangeText={(val) => onFieldChange('accreditations', val)}
          onFocus={onProfessionalFieldFocus}
          placeholder="e.g. MBA, AWS Certified Architect, PMP"
        />
      </CardEditorFieldGroup>
      <View className="h-4" />
    </View>
  );
}
