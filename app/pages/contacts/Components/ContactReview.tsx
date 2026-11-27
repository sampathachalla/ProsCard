import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { DuplicateContactBanner } from './DuplicateContactBanner';
import { CardImageViewer } from './CardImageViewer';
import { DuplicateContactModal } from './DuplicateContactModal';
import { type ContactReviewProps, useContactReview } from '../Hooks/useContactReview';
import { ContactHeroHeader } from './contactReview/ContactHeroHeader';
import { ContactNotices } from './contactReview/ContactNotices';
import { ContactMethodsGroup } from './contactReview/ContactMethodsGroup';
import { ContactWorkGroup } from './contactReview/ContactWorkGroup';
import { ContactAddressGroup } from './contactReview/ContactAddressGroup';
import { ContactNotesGroup } from './contactReview/ContactNotesGroup';
import { ContactCardPhoto } from './contactReview/ContactCardPhoto';
import { ContactReviewActions } from './contactReview/ContactReviewActions';

export { EMPTY_CONTACT_FORM, fillEmptyFields, findDuplicateContact } from '../Utils/contactForm';
export type { ContactFieldKey, ContactFormValues, ReviewNotice } from '../Utils/contactForm';

export function ContactReview(props: ContactReviewProps) {
  const review = useContactReview(props);
  const {
    insets,
    showDuplicateActions,
    replacementTarget,
    replacementContact,
    busy,
    setReplacementContact,
    onDiscardDuplicate,
    form,
    duplicateContact,
    card,
    storedImageUrl,
    viewerOpen,
    setViewerOpen,
    duplicatePromptOpen,
    setDuplicatePromptOpen,
    replaceDuplicate,
  } = review;

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background dark:bg-dark-background"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={Platform.OS === 'android' ? { paddingBottom: insets.bottom } : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'android' ? 24 : Math.max(insets.bottom, 24) + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {showDuplicateActions && replacementTarget && !replacementContact ? (
          <DuplicateContactBanner
            contactName={replacementTarget.name}
            disabled={busy}
            onReplace={() => setReplacementContact(replacementTarget)}
            onDiscard={onDiscardDuplicate}
          />
        ) : null}
        <ContactHeroHeader {...review} />

        <ContactNotices {...review} />

        {duplicateContact && !showDuplicateActions ? (
          <DuplicateContactBanner contactName={duplicateContact.name} />
        ) : null}

        {/* ===================== INSET GROUPED DETAILS ===================== */}
        <View className="space-y-4">
          <ContactMethodsGroup {...review} />

          <ContactWorkGroup {...review} />

          <ContactAddressGroup {...review} />

          <ContactNotesGroup {...review} />

          <ContactCardPhoto {...review} />

          <CardImageViewer
            visible={viewerOpen}
            onClose={() => setViewerOpen(false)}
            localUri={card?.uri}
            storedUrl={card ? undefined : storedImageUrl}
          />
          <DuplicateContactModal
            contactName={duplicateContact?.name ?? form.name}
            visible={duplicatePromptOpen && Boolean(duplicateContact)}
            onDiscard={() => {
              setDuplicatePromptOpen(false);
              onDiscardDuplicate?.();
            }}
            onReplace={() => { void replaceDuplicate(); }}
          />
        </View>

        <ContactReviewActions {...review} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
