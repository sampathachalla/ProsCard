import { TextInput, View } from 'react-native';
import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { Text } from '@/common/ui/Text';

export function EditorInput({
  borderless = false,
  hideLabel = false,
  label,
  large = false,
  maxLength,
  minHeight,
  multiline,
  nativeInput = false,
  onChangeText,
  onFocus,
  placeholder,
  roomy = false,
  showCharacterCount = true,
  size,
  value,
}: {
  borderless?: boolean;
  label: string;
  hideLabel?: boolean;
  large?: boolean;
  maxLength?: number;
  minHeight?: number;
  multiline?: boolean;
  /** Use a standard TextInput (full-page form) instead of BottomSheetTextInput. */
  nativeInput?: boolean;
  onChangeText: (value: string) => void;
  onFocus?: () => void;
  placeholder?: string;
  roomy?: boolean;
  showCharacterCount?: boolean;
  /** Text size; `large` is shorthand for 'lg'. */
  size?: 'sm' | 'base' | 'lg';
  value: string;
}) {
  const textSize = size ?? (large ? 'lg' : 'base');
  const InputComponent = nativeInput ? TextInput : BottomSheetTextInput;
  return (
    <View className="mb-4">
      {!hideLabel ? (
        <View className="mb-2 flex-row items-center justify-between">
          <Text variant="none" className="text-[14px] font-normal text-slate-500 dark:text-slate-400">
            {label}
          </Text>
          {showCharacterCount && maxLength ? (
            <Text variant="none" className="text-xs font-normal tabular-nums text-slate-500 dark:text-slate-400">
              {value.length}/{maxLength}
            </Text>
          ) : null}
        </View>
      ) : null}
      <InputComponent
        value={value}
        onChangeText={onChangeText}
        maxLength={maxLength}
        placeholder={placeholder ?? label}
        placeholderTextColor="#64748b"
        multiline={multiline}
        onFocus={onFocus}
        className={`font-normal text-textPrimary dark:text-dark-textPrimary ${
          borderless
            ? 'px-0.5 py-1'
            : 'rounded-lg border border-transparent bg-slate-100 px-4 py-3 dark:bg-dark-card'
        } ${textSize === 'lg' ? 'text-lg' : textSize === 'base' ? 'text-[16px]' : 'text-[15px]'}`}
        style={multiline ? { minHeight: minHeight ?? 84, textAlignVertical: 'top' } : { minHeight: 54 }}
      />
    </View>
  );
}
