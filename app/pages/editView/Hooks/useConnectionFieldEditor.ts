import type { CardDetailSection } from '@/pages/cards/Templates/cardDetailTemplate';
import { useState, useRef, useEffect } from 'react';
import type { DynamicCardFieldType, DynamicCardField } from '@/pages/cards/types/card.types';
import { useSharedValue } from 'react-native-reanimated';
import { connectionCounts, requiredCardConnectionStatus, reusableConnectionValue } from '@/pages/profile/Services/profileConnections';
import { getCards } from '@/pages/cards/Services/cardsService';
import { AVAILABLE_CONNECTION_FIELDS } from '../Config/cardSectionEditorConfig';
import { normalizeTitleKey } from '@/utils/normalizeTitleKey';
import type { CardSectionEditorProps } from '../types/cardSectionEditor.types';

type ConnectionFieldEditorProps = Pick<CardSectionEditorProps, 'card' | 'profile' | 'onConnectionsChange' | 'onConnectionScopeDecision'> & {
  section: CardDetailSection;
};

export function useConnectionFieldEditor({ card, section, profile, onConnectionsChange, onConnectionScopeDecision }: ConnectionFieldEditorProps) {
  const [editingConnectionId, setEditingConnectionId] = useState<string | null>(null);
  const [customFieldPickerOpen, setCustomFieldPickerOpen] = useState(false);
  const [customFieldSearch, setCustomFieldSearch] = useState('');
  const [pendingConnectionField, setPendingConnectionField] = useState<{
    title: string;
    type: DynamicCardFieldType;
  } | null>(null);
  const [pendingConnectionValue, setPendingConnectionValue] = useState('');
  const [connectionScopePrompt, setConnectionScopePrompt] = useState<{
    field: DynamicCardField;
    savedValue: string;
    mode: 'add' | 'edit';
  } | null>(null);
  const pendingScopedAddRef = useRef<{
    option: { title: string; type: DynamicCardFieldType };
    value: string;
  } | null>(null);
  const activeConnectionDragIndex = useSharedValue(-1);
  const connectionDragOffsetY = useSharedValue(0);

  // Match the card renderer: the editor should contain only fields that are
  // actually present on this card, not every empty field available on the profile.
  const connectionFields = (
    card.connectionFieldsCustomized
      ? card.connectionFields
      : section.fields.map(
          (field) =>
            ({
              id: field.id,
              title: field.title,
              type: field.type === 'image' || field.type === 'multiline' ? 'text' : field.type,
              value: field.value,
            }) as DynamicCardField,
        )
  ).filter((field) => field.value.trim().length > 0 || field.id === editingConnectionId);
  const connectionFieldsRef = useRef(connectionFields);
  const contactCounts = connectionCounts(connectionFields);
  const requiredContactStatus = requiredCardConnectionStatus(connectionFields);
  useEffect(() => {
    connectionFieldsRef.current = connectionFields;
  }, [connectionFields]);

  const changeConnection = (index: number, patch: Partial<DynamicCardField>) =>
    onConnectionsChange(connectionFields.map((field, i) => (i === index ? { ...field, ...patch } : field)));

  const finishEditingConnection = (field: DynamicCardField) => {
    setEditingConnectionId(null);
    const value = field.value.trim();
    if (!value) return;
    const savedValue = reusableConnectionValue(profile, getCards(), undefined, field).trim();
    if (savedValue && savedValue !== value) {
      setConnectionScopePrompt({ field: { ...field, value }, savedValue, mode: 'edit' });
      return;
    }
    onConnectionScopeDecision?.({ ...field, value }, 'account');
  };
  const moveConnection = (from: number, to: number) => {
    if (from === to) return;
    const reordered = [...connectionFieldsRef.current];
    const [moved] = reordered.splice(from, 1);
    reordered.splice(to, 0, moved);
    connectionFieldsRef.current = reordered;
    onConnectionsChange(reordered);
  };
  const availableConnectionFields = AVAILABLE_CONNECTION_FIELDS.filter(
    (option) =>
      option.title.toLowerCase().includes(customFieldSearch.trim().toLowerCase()) &&
      !connectionFields.some((field) => normalizeTitleKey(field.title) === normalizeTitleKey(option.title)),
  );
  const commitConnectionField = (option: { title: string; type: DynamicCardFieldType }, value: string) => {
    const idBase = normalizeTitleKey(option.title) || 'custom';
    onConnectionsChange([
      ...connectionFields,
      {
        id: `${idBase}-${Date.now()}`,
        title: option.title,
        type: option.type,
        value: value.trim(),
      },
    ]);
    setCustomFieldSearch('');
    setPendingConnectionField(null);
    setPendingConnectionValue('');
    setCustomFieldPickerOpen(false);
  };
  const requestAddConnectionField = (option: { title: string; type: DynamicCardFieldType }, rawValue: string) => {
    const value = rawValue.trim();
    if (!value) return;
    const field: DynamicCardField = {
      id: `${normalizeTitleKey(option.title) || 'custom'}-${Date.now()}`,
      title: option.title,
      type: option.type,
      value,
    };
    const savedValue = reusableConnectionValue(profile, getCards(), card.id, field).trim();
    if (savedValue && savedValue !== value) {
      pendingScopedAddRef.current = { option, value };
      setPendingConnectionField(null);
      setCustomFieldPickerOpen(false);
      setConnectionScopePrompt({ field, savedValue, mode: 'add' });
      return;
    }
    onConnectionScopeDecision?.(field, 'account');
    commitConnectionField(option, value);
  };
  const chooseConnectionScope = (scope: 'card' | 'account') => {
    const prompt = connectionScopePrompt;
    if (!prompt) return;
    onConnectionScopeDecision?.(prompt.field, scope);
    if (prompt.mode === 'add' && pendingScopedAddRef.current) {
      const { option, value } = pendingScopedAddRef.current;
      commitConnectionField(option, value);
    }
    pendingScopedAddRef.current = null;
    setConnectionScopePrompt(null);
  };
  const toggleCustomFieldPicker = () => {
    setEditingConnectionId(null);
    setCustomFieldPickerOpen((current) => !current);
  };
  const showExistingConnectionFields = !customFieldPickerOpen && pendingConnectionField === null;

  return {
    requiredContactStatus,
    customFieldPickerOpen,
    toggleCustomFieldPicker,
    customFieldSearch,
    setCustomFieldSearch,
    availableConnectionFields,
    setPendingConnectionField,
    setPendingConnectionValue,
    showExistingConnectionFields,
    connectionFields,
    editingConnectionId,
    activeConnectionDragIndex,
    connectionDragOffsetY,
    moveConnection,
    changeConnection,
    finishEditingConnection,
    setEditingConnectionId,
    pendingConnectionField,
    pendingConnectionValue,
    requestAddConnectionField,
    connectionScopePrompt,
    chooseConnectionScope,
  };
}
