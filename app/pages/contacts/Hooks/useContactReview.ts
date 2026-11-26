import {
  type ContactFormValues,
  type ContactFieldKey,
  type ReviewNotice,
  fitContactForm,
  findDuplicateContact,
  CONTACT_FIELD_LIMITS,
  fillEmptyFields,
  AUTOFILL_NOTICE,
  EMAIL_PATTERN,
  getAvatarBgColor,
} from '../Utils/contactForm';
import type { ProcessedCard } from '@/pages/scanner/types/scanner.types';
import type { Contact } from '@/pages/contacts/types/contact.types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState, useRef, useMemo, useEffect } from 'react';
import { CONTACT_TEXT_LIMITS } from '@/utils/cardTextLayout';
import { useCardCapture, type CaptureMode } from '@/pages/scanner/Hooks/useCardCapture';
import { useCardReader } from '@/pages/scanner/Hooks/useCardReader';
import { Platform, Alert, Keyboard, Linking } from 'react-native';
import { saveDirectlyToNativeContacts } from '@/utils/nativeContacts';
import { Gesture } from 'react-native-gesture-handler';
import { rotateCardPhoto } from '@/pages/scanner/Services/cardReaderService';
import { initialsFor } from '@/pages/contacts/Services/contactsService';

export type ContactReviewProps = {
  contactId?: string;
  mode: 'create' | 'edit';
  initialValues: ContactFormValues;
  /** A new, unsaved card photo on the device (from the scanner or a rescan). */
  initialCard?: ProcessedCard | null;
  /** The card photo already stored for this contact. */
  storedImageUrl?: string;
  initialAutoFilled?: ContactFieldKey[];
  initialNotice?: ReviewNotice | null;
  /**
   * View mode (false) shows the saved details read-only with quick actions; edit mode (true, the default)
   * shows photo Retake/Upload, editable fields and the Save/Delete buttons.
   */
  editing?: boolean;
  /** Event the contact was met at (badge scans); shown in the details and editable while editing. */
  eventName?: string;
  /** Captured from an event badge: the photo section is labelled as a badge. */
  isBadge?: boolean;
  /** `newCard` is set only when the user added or replaced the card photo. */
  onSave: (values: ContactFormValues, newCard: ProcessedCard | null, extras: { eventName: string }) => Promise<void>;
  existingContacts?: Contact[];
  onDiscardDuplicate?: () => void;
  onReplaceDuplicate?: (contactId: string, values: ContactFormValues, newCard: ProcessedCard | null) => Promise<void>;
  onDelete?: () => Promise<void>;
};

export function useContactReview({
  contactId,
  mode,
  initialValues,
  initialCard = null,
  storedImageUrl,
  initialAutoFilled = [],
  initialNotice = null,
  editing = true,
  eventName: initialEventName = '',
  isBadge = false,
  existingContacts = [],
  onSave,
  onDiscardDuplicate,
  onReplaceDuplicate,
  onDelete,
}: ContactReviewProps) {
  const insets = useSafeAreaInsets();
  const [card, setCard] = useState<ProcessedCard | null>(initialCard);
  const [form, setForm] = useState(() => fitContactForm(initialValues));
  const [eventName, setEventName] = useState(() => initialEventName.slice(0, CONTACT_TEXT_LIMITS.eventName));
  const showEvent = isBadge || Boolean(initialEventName.trim());
  const [autoFilled, setAutoFilled] = useState<ContactFieldKey[]>(initialAutoFilled);
  const [notice, setNotice] = useState<ReviewNotice | null>(initialNotice);
  const [errors, setErrors] = useState<Partial<Record<ContactFieldKey, string>>>({});
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [rotating, setRotating] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [savingToPhone, setSavingToPhone] = useState(false);
  const [duplicatePromptOpen, setDuplicatePromptOpen] = useState(false);
  const [replacementContact, setReplacementContact] = useState<Contact>();
  const { busy: capturing, captureCard } = useCardCapture();
  const reader = useCardReader();
  const formRef = useRef(form);
  const duplicateContact = useMemo(
    () => mode === 'create' ? findDuplicateContact(existingContacts, form, contactId) : undefined,
    [contactId, existingContacts, form, mode],
  );
  const replacementTarget = replacementContact ?? duplicateContact;
  const showDuplicateActions = Platform.OS === 'android' && Boolean(card && replacementTarget && onReplaceDuplicate && onDiscardDuplicate);

  const handleSaveToPhoneContacts = async () => {
    if (savingToPhone) return;
    setSavingToPhone(true);
    try {
      await saveDirectlyToNativeContacts({
        name: form.name,
        title: form.title,
        company: form.company,
        phone: form.phone,
        secondaryPhone: form.secondaryPhone,
        email: form.email,
        website: form.website,
        address: form.address,
        note: form.notes,
        photoUrl: card?.uri || storedImageUrl,
      });
    } finally {
      setSavingToPhone(false);
    }
  };

  useEffect(() => {
    formRef.current = form;
  }, [form]);

  const reading = reader.status === 'reading';
  const hasPhoto = Boolean(card || storedImageUrl);
  const busy = saving || deleting || capturing || reading || rotating;
  // Double-tap the card photo to see it full screen; single taps still reach the buttons on top of it.
  const openViewer = Gesture.Tap()
    .numberOfTaps(2)
    .runOnJS(true)
    .onEnd(() => {
      if (hasPhoto && !reading) setViewerOpen(true);
    });

  const setField = (key: ContactFieldKey, value: string) => {
    setForm((current) => ({ ...current, [key]: value.slice(0, CONTACT_FIELD_LIMITS[key]) }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  /** Replaces the card photo and fills any empty fields from it. */
  const replaceCard = async (captureMode: CaptureMode) => {
    const next = await captureCard(captureMode);
    if (!next) return;
    const previous = card;
    setCard(next);
    setNotice(null);
    const result = await reader.read(next);
    if (result.status === 'stale') return;
    if (result.status === 'notACard' || result.status === 'noCrop') {
      setCard(previous);
      Alert.alert(
        result.status === 'noCrop' ? 'Couldn’t crop the card' : 'No business card found',
        result.status === 'noCrop'
          ? 'Keep all four corners visible and try again with the card on a plain surface.'
          : 'We couldn’t find a business card in that photo. Try again with a clear photo of the card.',
        [
          { text: 'Take photo', onPress: () => { void replaceCard('scan'); } },
          { text: 'Upload photo', onPress: () => { void replaceCard('library'); } },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
      return;
    }
    setReplacementContact(undefined);
    if (result.status !== 'done') {
      if (result.card) setCard(result.card);
      setNotice({ tone: 'warning', text: 'Couldn’t read the card. The photo was added; enter the details yourself.' });
      return;
    }
    setCard(result.card);
    const { values, filled } = fillEmptyFields(formRef.current, result.reading.contact);
    setForm(values);
    setAutoFilled(filled);
    setNotice(filled.length ? AUTOFILL_NOTICE : null);
  };

  const rotate = async () => {
    if (!card || rotating) return;
    setRotating(true);
    try {
      const uri = await rotateCardPhoto(card.uri);
      setCard({ ...card, uri, mimeType: 'image/jpeg', fileName: undefined });
    } catch {
      Alert.alert('Rotate failed', 'Could not rotate the photo. Please try again.');
    } finally {
      setRotating(false);
    }
  };

  const toggleCrop = () => {
    if (!card?.originalUri) return;
    setCard({ ...card, uri: card.originalUri, originalUri: card.uri, autoCropped: !card.autoCropped });
  };

  const validate = () => {
    const next: Partial<Record<ContactFieldKey, string>> = {};
    if (!form.name.trim()) next.name = 'Enter the person’s name.';
    if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) next.email = 'Enter a valid email address.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const save = async () => {
    if (showDuplicateActions) {
      if (replacementContact) await replaceDuplicate();
      return;
    }
    Keyboard.dismiss();
    if (busy || !validate()) return;
    if (duplicateContact && onReplaceDuplicate && onDiscardDuplicate) {
      setDuplicatePromptOpen(true);
      return;
    }
    setSaving(true);
    try {
      const values = Object.fromEntries(
        Object.entries(form).map(([key, value]) => [key, value.trim()])
      ) as ContactFormValues;
      await onSave(values, card, { eventName: eventName.trim() });
    } catch (reason) {
      Alert.alert('Save failed', reason instanceof Error ? reason.message : 'Could not save this contact. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  async function replaceDuplicate() {
    Keyboard.dismiss();
    if (!replacementTarget || !onReplaceDuplicate || busy || !validate()) return;
    setDuplicatePromptOpen(false);
    setSaving(true);
    try {
      const values = Object.fromEntries(
        Object.entries(form).map(([key, value]) => [key, value.trim()]),
      ) as ContactFormValues;
      await onReplaceDuplicate(replacementTarget.id, values, card);
    } catch (reason) {
      Alert.alert('Replace failed', reason instanceof Error ? reason.message : 'Could not replace this contact. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  const confirmDelete = () => {
    if (!onDelete || busy) return;
    Alert.alert('Delete Contact', `Are you sure you want to delete ${form.name || 'this contact'}? This action cannot be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete Contact',
        style: 'destructive',
        onPress: async () => {
          setDeleting(true);
          try {
            await onDelete();
          } catch (reason) {
            Alert.alert('Delete failed', reason instanceof Error ? reason.message : 'Please try again.');
          } finally {
            setDeleting(false);
          }
        },
      },
    ]);
  };

  const openLink = (url: string, failure: string) => {
    Linking.openURL(url).catch(() => Alert.alert('Could not open', failure));
  };

  const initials = initialsFor(form.name);
  const avatarBg = getAvatarBgColor(form.name);
  const cleanedPhone = form.phone.trim().replace(/[^\d+]/g, '');
  const cleanedSecondaryPhone = form.secondaryPhone.trim().replace(/[^\d+]/g, '');
  const cleanedEmail = form.email.trim();
  const cleanedWebsite = form.website.trim();
  const formattedWebsiteUrl = cleanedWebsite
    ? /^https?:\/\//i.test(cleanedWebsite)
      ? cleanedWebsite
      : `https://${cleanedWebsite}`
    : '';

  return {
    insets,
    showDuplicateActions,
    replacementTarget,
    replacementContact,
    busy,
    setReplacementContact,
    onDiscardDuplicate,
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
    notice,
    duplicateContact,
    cleanedPhone,
    openLink,
    autoFilled,
    cleanedSecondaryPhone,
    cleanedEmail,
    formattedWebsiteUrl,
    hasPhoto,
    isBadge,
    card,
    openViewer,
    storedImageUrl,
    toggleCrop,
    rotating,
    rotate,
    viewerOpen,
    setViewerOpen,
    duplicatePromptOpen,
    setDuplicatePromptOpen,
    replaceDuplicate,
    mode,
    saving,
    save,
    onDelete,
    confirmDelete,
    deleting,
  };
}
