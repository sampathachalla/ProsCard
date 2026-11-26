import { View, Pressable, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { Text } from '@/common/ui/Text';
import { MINIMUM_CARD_CONNECTION_FIELDS, reusableConnectionValue } from '@/pages/profile/Services/profileConnections';
import { Plus, ChevronUp, ChevronDown, Search, Check, Pencil, Trash2 } from 'lucide-react-native';
import { getFieldIcon } from '@/pages/cards/Templates/sections/SectionSharedComponents';
import { getCards } from '@/pages/cards/Services/cardsService';
import { DraggableConnectionRow } from './DraggableConnectionRow';
import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { ConnectionScopeModal } from '../ConnectionScopeModal';
import type { EditorContentProps } from '../../types/cardSectionEditor.types';

type ConnectionsContentProps = Pick<
  EditorContentProps,
  | 'requiredContactStatus'
  | 'customFieldPickerOpen'
  | 'toggleCustomFieldPicker'
  | 'customFieldSearch'
  | 'setCustomFieldSearch'
  | 'availableConnectionFields'
  | 'setPendingConnectionField'
  | 'setPendingConnectionValue'
  | 'profile'
  | 'card'
  | 'showExistingConnectionFields'
  | 'connectionFields'
  | 'editingConnectionId'
  | 'activeConnectionDragIndex'
  | 'connectionDragOffsetY'
  | 'moveConnection'
  | 'changeConnection'
  | 'finishEditingConnection'
  | 'setEditingConnectionId'
  | 'onConnectionsChange'
  | 'pendingConnectionField'
  | 'pendingConnectionValue'
  | 'requestAddConnectionField'
  | 'connectionScopePrompt'
  | 'chooseConnectionScope'
>;

export function ConnectionsContent({
  requiredContactStatus,
  customFieldPickerOpen,
  toggleCustomFieldPicker,
  customFieldSearch,
  setCustomFieldSearch,
  availableConnectionFields,
  setPendingConnectionField,
  setPendingConnectionValue,
  profile,
  card,
  showExistingConnectionFields,
  connectionFields,
  editingConnectionId,
  activeConnectionDragIndex,
  connectionDragOffsetY,
  moveConnection,
  changeConnection,
  finishEditingConnection,
  setEditingConnectionId,
  onConnectionsChange,
  pendingConnectionField,
  pendingConnectionValue,
  requestAddConnectionField,
  connectionScopePrompt,
  chooseConnectionScope,
}: ConnectionsContentProps) {
  return (
    <View>
      <View className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/60">
        <View className="flex-row items-center justify-between">
          <Text className="font-bold text-textPrimary dark:text-white">Contact methods</Text>
          <Text
            accessibilityLabel={`${requiredContactStatus.completedCount} of ${MINIMUM_CARD_CONNECTION_FIELDS} required contact groups`}
            className={`text-sm font-black ${
              requiredContactStatus.complete
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-amber-600 dark:text-amber-400'
            }`}
          >
            {requiredContactStatus.completedCount}/{MINIMUM_CARD_CONNECTION_FIELDS}
          </Text>
        </View>
        <Text className="mt-1 text-xs leading-5 text-textMuted dark:text-slate-400">
          Required: email plus one website or social link. Saved account values are filled in automatically.
        </Text>
      </View>
      <View className="mb-4">
        <Pressable
          accessibilityLabel={`${customFieldPickerOpen ? 'Close' : 'Open'} add custom field list`}
          accessibilityRole="button"
          accessibilityState={{ expanded: customFieldPickerOpen }}
          onPress={toggleCustomFieldPicker}
          className={`min-h-[60px] flex-row items-center justify-center border-2 border-dashed border-primary/40 bg-blue-50/50 active:opacity-75 dark:border-primary/40 dark:bg-blue-950/20 ${
            customFieldPickerOpen ? 'rounded-t-2xl' : 'rounded-2xl'
          }`}
        >
          <Plus color="#3b82f6" size={19} strokeWidth={2.5} />
          <Text className="ml-2 font-bold text-primary dark:text-dark-primary">Add Custom Field</Text>
          <View className="absolute right-4">
            {customFieldPickerOpen ? <ChevronUp color="#64748b" size={20} /> : <ChevronDown color="#64748b" size={20} />}
          </View>
        </Pressable>

        {customFieldPickerOpen ? (
          <View className="pt-3">
            <Text className="mb-3 px-1 text-xs leading-5 text-textMuted dark:text-slate-400">
              Choose a platform, enter its value, and add it to your contact list.
            </Text>
            <View className="mb-3 flex-row items-center rounded-lg border border-transparent bg-slate-100 px-4 dark:bg-dark-card">
              <Search color="#64748b" size={17} />
              <TextInput
                accessibilityLabel="Search available fields"
                value={customFieldSearch}
                onChangeText={setCustomFieldSearch}
                placeholder="Search platforms"
                placeholderTextColor="#64748b"
                className="ml-2.5 min-h-[54px] flex-1 text-[16px] font-normal text-textPrimary dark:text-dark-textPrimary"
              />
            </View>
            <View>
              {availableConnectionFields.map((option) => {
                const Icon = getFieldIcon(option.title, option.type);
                return (
                  <Pressable
                    key={option.title}
                    accessibilityLabel={`Add ${option.title}`}
                    accessibilityRole="button"
                    onPress={() => {
                      setPendingConnectionField(option);
                      setPendingConnectionValue(
                        reusableConnectionValue(
                          profile,
                          getCards(),
                          card.id,
                          { id: option.title, title: option.title },
                        ),
                      );
                    }}
                    className="mb-2 flex-row items-center rounded-xl border border-slate-200 bg-white px-3 py-2.5 active:border-blue-400 active:bg-blue-50 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <View className="h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                      <Icon color="#3b82f6" size={18} />
                    </View>
                    <Text className="ml-3 flex-1 text-sm font-bold text-textPrimary dark:text-white">{option.title}</Text>
                    <View className="h-8 w-8 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950/60">
                      <Plus color="#3b82f6" size={17} strokeWidth={2.5} />
                    </View>
                  </Pressable>
                );
              })}
              {!availableConnectionFields.length ? (
                <Text className="py-6 text-center text-sm text-textMuted dark:text-slate-400">No available fields found</Text>
              ) : null}
            </View>
          </View>
        ) : null}
      </View>

      {/* Connection Fields List */}
      {showExistingConnectionFields
        ? connectionFields.map((field, index) => {
            const Icon = getFieldIcon(field.id, field.type);
            const editing = editingConnectionId === field.id;
            const placeholder =
              field.type === 'email'
                ? 'name@example.com'
                : field.type === 'phone'
                  ? '+1 (555) 000-0000'
                  : field.type === 'url'
                    ? 'https://example.com'
                    : `Enter ${field.title.toLowerCase()}`;
            return (
              <DraggableConnectionRow
                key={field.id}
                activeDragIndex={activeConnectionDragIndex}
                dragOffsetY={connectionDragOffsetY}
                index={index}
                itemCount={connectionFields.length}
                onMove={moveConnection}
              >
                <View
                  className={`mb-2 flex-row items-center border px-3 py-2.5 dark:bg-[#0b1120] ${
                    editing ? 'rounded-xl border-blue-400 bg-blue-50 dark:border-blue-500/70' : 'rounded-xl border-slate-200 bg-card dark:border-slate-800'
                  }`}
                >
                  <View className="h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                    <Icon color="#3b82f6" size={18} />
                  </View>
                  <View className="ml-3 min-w-0 flex-1">
                    {editing ? (
                      <BottomSheetTextInput
                        autoFocus
                        value={field.value}
                        onChangeText={(value) => changeConnection(index, { value })}
                        onSubmitEditing={() => finishEditingConnection(field)}
                        placeholder={placeholder}
                        placeholderTextColor="#64748b"
                        className="min-h-[44px] rounded-lg bg-slate-100 px-3 text-[15px] font-normal text-textPrimary dark:bg-dark-card dark:text-dark-textPrimary"
                        returnKeyType="done"
                      />
                    ) : (
                      <Text className="text-sm font-bold text-textPrimary dark:text-white" numberOfLines={1}>
                        {field.title}
                      </Text>
                    )}
                  </View>
                  <Pressable
                    accessibilityLabel={`${editing ? 'Finish editing' : 'Edit'} ${field.title}`}
                    accessibilityRole="button"
                    onPress={() => {
                      if (editing) finishEditingConnection(field);
                      else setEditingConnectionId(field.id);
                    }}
                    className={`ml-2 h-9 w-9 items-center justify-center rounded-lg ${editing ? 'bg-blue-500' : 'bg-slate-100 dark:bg-slate-800'}`}
                  >
                    {editing ? <Check color="#ffffff" size={17} strokeWidth={2.7} /> : <Pencil color="#3b82f6" size={16} />}
                  </Pressable>
                  {!editing ? (
                    <Pressable
                      accessibilityLabel={`Delete ${field.title}`}
                      accessibilityRole="button"
                      onPress={() => onConnectionsChange(connectionFields.filter((_, itemIndex) => itemIndex !== index))}
                      className="ml-1.5 h-9 w-9 items-center justify-center rounded-lg bg-rose-50 dark:bg-rose-950/40"
                    >
                      <Trash2 color="#ef4444" size={16} />
                    </Pressable>
                  ) : null}
                </View>
              </DraggableConnectionRow>
            );
          })
        : null}

      <Modal
        animationType="fade"
        transparent
        visible={Boolean(pendingConnectionField)}
        onRequestClose={() => {
          setPendingConnectionField(null);
          setPendingConnectionValue('');
        }}
      >
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1 justify-center bg-black/60 px-5">
          {pendingConnectionField ? (
            <View className="w-full max-w-xl self-center rounded-[24px] border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-[#0b1120]">
              <View className="mb-4 flex-row items-center">
                {(() => {
                  const Icon = getFieldIcon(pendingConnectionField.title, pendingConnectionField.type);
                  return (
                    <View className="h-11 w-11 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/60">
                      <Icon color="#3b82f6" size={20} />
                    </View>
                  );
                })()}
                <View className="ml-3 min-w-0 flex-1">
                  <Text className="text-base font-bold text-textPrimary dark:text-white">Add {pendingConnectionField.title}</Text>
                  <Text className="mt-0.5 text-xs text-textMuted dark:text-slate-400">Enter the value you want displayed on your card</Text>
                </View>
              </View>

              <TextInput
                autoFocus
                accessibilityLabel={`${pendingConnectionField.title} value`}
                value={pendingConnectionValue}
                onChangeText={setPendingConnectionValue}
                onSubmitEditing={() => {
                  if (pendingConnectionValue.trim()) {
                    requestAddConnectionField(pendingConnectionField, pendingConnectionValue);
                  }
                }}
                placeholder={
                  pendingConnectionField.type === 'email'
                    ? 'name@example.com'
                    : pendingConnectionField.type === 'phone'
                      ? '+1 (555) 000-0000'
                      : pendingConnectionField.type === 'url'
                        ? 'https://example.com'
                        : `Enter ${pendingConnectionField.title.toLowerCase()}`
                }
                placeholderTextColor="#64748b"
                className="min-h-[54px] rounded-lg border border-transparent bg-slate-100 px-4 text-[16px] font-normal text-textPrimary dark:bg-dark-card dark:text-dark-textPrimary"
                keyboardType={
                  pendingConnectionField.type === 'email'
                    ? 'email-address'
                    : pendingConnectionField.type === 'phone'
                      ? 'phone-pad'
                      : pendingConnectionField.type === 'url'
                        ? 'url'
                        : 'default'
                }
                returnKeyType="done"
              />

              <View className="mt-5 flex-row justify-end gap-2">
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setPendingConnectionField(null);
                    setPendingConnectionValue('');
                  }}
                  className="min-h-[44px] items-center justify-center rounded-xl border border-slate-200 px-5 active:opacity-70 dark:border-slate-700"
                >
                  <Text className="font-bold text-textPrimary dark:text-white">Cancel</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  disabled={!pendingConnectionValue.trim()}
                  onPress={() => requestAddConnectionField(pendingConnectionField, pendingConnectionValue)}
                  className="min-h-[44px] items-center justify-center rounded-xl bg-blue-500 px-6 active:opacity-70 disabled:opacity-40"
                >
                  <Text className="font-bold text-white">Add</Text>
                </Pressable>
              </View>
            </View>
          ) : null}
        </KeyboardAvoidingView>
      </Modal>
      <ConnectionScopeModal
        fieldLabel={connectionScopePrompt?.field.title ?? ''}
        newValue={connectionScopePrompt?.field.value ?? ''}
        savedValue={connectionScopePrompt?.savedValue ?? ''}
        visible={Boolean(connectionScopePrompt)}
        onChoose={chooseConnectionScope}
      />
    </View>
  );
}
